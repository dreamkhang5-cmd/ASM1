import Image from "next/image";
import Link from "next/link";
import ArtImage from "./components/ArtImage";

const classes = [
  ["Warrior", "Giáp nặng, kiếm lớn. Đứng tuyến đầu và chịu đòn thay cả đội.", "/images/class-warrior.webp"],
  ["Mage", "Phép thuật từ xa. Máu mỏng nhưng sát thương bùng nổ.", "/images/class-mage.webp"],
  ["Archer", "Nhanh nhẹn, bắn chính xác từ trong làn sương.", "/images/class-archer.webp"],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-art">
          <Image
            src="/images/hero.webp"
            alt="Thành trì cổ trong làn sương của MẸO Sương Lĩnh"
            fill
            sizes="100vw"
            preload
            className="hero-img"
          />
        </div>
        <div className="wrap">
          <h1>MẸO Sương Lĩnh,<br />game nhập vai</h1>
          <p>Chọn Warrior, Mage hoặc Archer và đưa nhân vật từ cấp 1 lên cấp 100.</p>
          <div className="actions">
            <Link href="/dang-nhap" className="btn primary">Tạo tài khoản</Link>
            <Link href="#lop" className="btn">Xem ba lớp</Link>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2>Thế giới game</h2>
        <p>Vùng đất MẸO Sương Lĩnh bị màn sương dày che phủ từ nhiều thế kỷ. Lâu đài cổ, rừng thông và đỉnh núi đều giấu những bí mật đang chờ người dũng cảm.</p>
        <div className="frames">
          <div className="frame">
            <ArtImage src="/images/world-castle.webp" alt="Lâu đài cổ bị sương che phủ" sizes="(max-width: 960px) 100vw, 50vw" />
          </div>
          <div className="frame">
            <ArtImage src="/images/world-forest.webp" alt="Rừng thông trong làn sương" sizes="(max-width: 960px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section id="lop" className="section wrap">
        <h2>Ba lớp nhân vật</h2>
        <div className="grid">
          {classes.map(([name, desc, src]) => (
            <article key={name} className="card">
              <div className="frame portrait">
                <ArtImage src={src} alt={`Minh họa lớp ${name}`} sizes="(max-width: 960px) 100vw, 33vw" />
              </div>
              <h3>{name}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <h2>Chỉ số nhân vật</h2>
        <ul className="stats">
          <li>1–100<span>Cấp độ</span></li>
          <li>100<span>Máu khởi đầu</span></li>
          <li>2–50<span>Ký tự tên nhân vật</span></li>
          <li>6+<span>Ký tự mật khẩu</span></li>
        </ul>
        <div className="frame stats-frame">
          <ArtImage src="/images/character-stats.webp" alt="Bảng chỉ số nhân vật MẸO Sương Lĩnh" sizes="(max-width: 720px) 100vw, 720px" />
        </div>
      </section>

      <section className="section wrap">
        <h2>Ba bước vào game</h2>
        <div className="grid">
          <div className="card"><h3>Đăng ký</h3><p>Tạo tài khoản bằng tên và mật khẩu.</p></div>
          <div className="card"><h3>Đăng nhập</h3><p>Vào trang tài khoản của bạn.</p></div>
          <div className="card"><h3>Tạo nhân vật</h3><p>Đặt tên, chọn lớp và bắt đầu.</p></div>
        </div>
        <div className="frame steps-frame">
          <ArtImage src="/images/game-steps.webp" alt="Ba bước bắt đầu chơi MẸO Sương Lĩnh" sizes="100vw" />
        </div>
        <div className="actions"><Link href="/dang-nhap" className="btn primary">Tạo tài khoản</Link></div>
      </section>
    </>
  );
}
