# TEST_REPORT – GameApi ASM1 (SQL Server)

- Ngày kiểm thử: 2026-11-25
- Base URL: `http://localhost:5263`
- Database: SQL Server `LAPTOP-QVSBT2PO`, database `GameAsm1`, xác thực Windows (`Trusted_Connection=True`)
- Công cụ: .NET SDK 11.0.100, project target `net8.0`, EF Core 8.0.31, Microsoft.EntityFrameworkCore.SqlServer 8.0.31
- Cách chạy: `dotnet run` trong thư mục `GameApi`, sau đó chạy script kiểm thử bằng HTTP thật.

## Chuyển đổi provider

- Đã gỡ `Pomelo.EntityFrameworkCore.MySql` 8.0.3.
- Đã cài `Microsoft.EntityFrameworkCore.SqlServer` 8.0.31, cùng major với `Microsoft.EntityFrameworkCore.Design` 8.0.31.
- `Program.cs` dùng `UseSqlServer(connectionString)`.
- `AppDbContext` không còn cấu hình kiểu cột riêng của MySQL; giữ `MaxLength`, `Required`, unique index `Username`, quan hệ 1–n và cascade delete.
- Đã xóa migration MySQL cũ và tạo lại `20261125080802_InitialCreate` cho SQL Server.

## Kết quả 12 ca bắt buộc

| Mã | Gọi | Mong đợi | HTTP thực tế | Kết quả |
|----|-----|----------|--------------|---------|
| TC01 | POST `/api/auth/register` `sinhvien01` / `123456` | 201, có id + username, không có mật khẩu | 201 | ĐẠT |
| TC02 | Register `sinhvien01` lần nữa | 409 `"Tên đăng nhập đã tồn tại"` | 409 | ĐẠT |
| TC03 | Register với password `123` | 400, lỗi ở trường `Password` | 400 | ĐẠT |
| TC04 | Login `sinhvien01` sai mật khẩu | 401 `"Sai tên đăng nhập hoặc mật khẩu"` | 401 | ĐẠT |
| TC05 | Login `sinhvien01` / `123456` | 200, có token | 200 | ĐẠT |
| TC06 | POST `/api/characters` không có token | 401 | 401 | ĐẠT |
| TC07 | Gắn `Authorization: Bearer <token TC05>` | Token hợp lệ (không bị 401) | 400 validation | ĐẠT |
| TC08 | POST characters `{"name":"Hiep Si Rong","class":"Warrior"}` | 201, level 1, hp 100, accountId đúng | 201 | ĐẠT |
| TC09 | POST characters với name rỗng | 400, lỗi ở trường `Name` | 400 | ĐẠT |
| TC10 | PUT `characters/1` level 5, hp 250 | 200, level 5, hp 250 | 200 | ĐẠT |
| TC11 | PUT `characters/1` với level 0 | 400, lỗi ở trường `Level` | 400 | ĐẠT |
| TC12 | Tạo nhân vật bằng token `sinhvien02`, PUT bằng token `sinhvien01` | 404 `"Không tìm thấy nhân vật của bạn"` | 404 | ĐẠT |

Tổng: **12/12 đạt**.

## Bằng chứng chính

- TC01: `{"id":1,"username":"sinhvien01"}` – không có trường mật khẩu hay `passwordHash`.
- TC02: `{"message":"Tên đăng nhập đã tồn tại"}`.
- TC03: `errors.Password = ["The field Password must be a string with a minimum length of 6 and a maximum length of 100."]`.
- TC04: `{"message":"Sai tên đăng nhập hoặc mật khẩu"}` – dùng chung cho sai username và sai mật khẩu.
- TC05: `{"token":"eyJhbGciOiJIUzI1NiIs...","username":"sinhvien01"}` – JWT HS256, hạn 1 ngày.
- TC07: request có token và body rỗng trả 400 validation, chứng minh token được chấp nhận (nếu token sai sẽ là 401).
- TC08: `{"id":1,"name":"Hiep Si Rong","class":"Warrior","level":1,"hp":100,"accountId":1}`.
- TC09: `errors.Name = ["The Name field is required.", ...]`.
- TC10: `{"id":1,"name":"Hiep Si Rong","class":"Warrior","level":5,"hp":250,"accountId":1}`.
- TC11: `errors.Level = ["The field Level must be between 1 and 100."]`.
- TC12: `{"message":"Không tìm thấy nhân vật của bạn"}` – trả 404, không phải 403.

## Kiểm thử bổ sung

| Mã | Nội dung | Mong đợi | HTTP thực tế | Kết quả |
|----|----------|----------|--------------|---------|
| EX01 | PUT thiếu trường `hp` | 400, lỗi ở trường `Hp` (không được 200) | 400 | ĐẠT |
| EX02 | Swagger document `/swagger/v1/swagger.json` | 200, đúng 4 API, có security definition `Bearer` | 200 | ĐẠT |
| EX03 | GET `/` | Redirect tới Swagger UI | 200 | ĐẠT |

Chi tiết EX01: `errors.Hp = ["The Hp field is required."]`. Nhờ `int?` + `[Required]`, body thiếu `hp` bị chặn thay vì gán 0.

Chi tiết EX02: `paths=4`, `bearer=True`, `title="Demo ASM1 - Game API"`. Bốn API gồm register, login, POST characters, PUT characters/{id}. Endpoint redirect `/` được đánh dấu `ExcludeFromDescription()` nên không tính vào Swagger.

## Kiểm tra SQL Server

Truy vấn trực tiếp database `GameAsm1` sau khi chạy test:

```
TABLES:
  __EFMigrationsHistory
  Accounts
  Characters

ACCOUNTS:
  1 | sinhvien01 | AQAAAAIAAY | 84
  2 | sinhvien02 | AQAAAAIAAY | 84

CHARACTERS:
  1 | Hiep Si Rong | Warrior | 5 | 250 | 1
  2 | Phap Su | Mage | 1 | 100 | 2

MIGRATIONS:
  20261125080802_InitialCreate | 8.0.31
```

Kết luận:

- Đủ 3 bảng `Accounts`, `Characters`, `__EFMigrationsHistory`.
- `PasswordHash` bắt đầu bằng `AQAAAA...` và dài 84 ký tự, không phải mật khẩu thô.
- Nhân vật sau TC10 có `level=5`, `hp=250` đúng trong DB.
- Unique index `IX_Accounts_Username` và FK `FK_Characters_Accounts_AccountId` (ON DELETE CASCADE) có trong migration SQL Server.

## Kiểm tra Swagger và phân lớp

- Swagger có nút Authorize kiểu HTTP bearer, dán token trực tiếp (không gõ chữ `Bearer`).
- `Program.cs` đúng thứ tự: `UseSwagger` → `UseSwaggerUI` → `UseAuthentication` → `UseAuthorization` → `MapControllers`.
- Không có `DbContext` hoặc `PasswordHash` trong `Controllers` và `DTOs`.
- Build cuối: 0 warning, 0 error.
