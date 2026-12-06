export const metadata = { title: 'About — Assunnah Blood Foundation' };
export default function About() {
  return (
    <div className="w sec" style={{ paddingTop: 40, maxWidth: 800 }}>
      <h1 className="ptitle" style={{ marginBottom: 12 }}>About Assunnah Blood Foundation</h1>
      <p className="m" style={{ lineHeight: 1.7 }}>We are a volunteer network of donors, students and organisers who believe no patient should wait for blood. Requests are free, donors are verified by phone, and every match stays within your district whenever possible.</p>
      <h2 id="volunteer" style={{ margin: '32px 0 8px' }}>Join as a volunteer</h2>
      <p className="m">Help verify donors, run donation camps or manage requests. Email us at <a href="mailto:info@assunnahblood.org"><u>info@assunnahblood.org</u></a>.</p>
      <h2 id="contact" style={{ margin: '32px 0 8px' }}>Contact and support</h2>
      <p className="m">Helpline <a href="tel:01700000000"><u>01700 000 000</u></a> · Dhaka, Bangladesh</p>
    </div>);
}
