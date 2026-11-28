// Tác giả, giấy phép và link gốc để trống có chủ đích: chưa có thông tin xác thực.
const canBoSung = "CẦN BỔ SUNG";
const images = [
  "hero.webp",
  "world-castle.webp",
  "world-forest.webp",
  "class-warrior.webp",
  "class-mage.webp",
  "class-archer.webp",
  "character-stats.webp",
  "game-steps.webp",
].map((file) => ({ file, author: canBoSung, license: canBoSung, url: canBoSung }));

export const metadata = { title: "Nguồn ảnh – MẸO Sương Lĩnh" };

export default function NguonAnhPage() {
  return (
    <div className="wrap">
      <div className="page-head"><h1>Nguồn ảnh</h1></div>
      <p>Các file trong <code>public/images</code> hiện chưa phải ảnh hợp lệ. Hãy thay thế bằng ảnh thật rồi điền nguồn bên dưới.</p>
      <div className="table-scroll">
        <table>
          <thead><tr><th>File</th><th>Tác giả</th><th>Giấy phép</th><th>Trang gốc</th></tr></thead>
          <tbody>
            {images.map((i) => (
              <tr key={i.file}>
                <td>{i.file}</td>
                <td>{i.author}</td>
                <td>{i.license}</td>
                <td>{i.url === canBoSung ? i.url : <a href={i.url}>Mở link</a>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
