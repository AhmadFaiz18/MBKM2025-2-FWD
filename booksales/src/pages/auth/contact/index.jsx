import Header from "../../../component/shared/Header";
import Footer from "../../../component/shared/Footer";


export default function Contact() {
    return(
    <>
    {/* CONTACT SECTION */}
      <section id="contact" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Hubungi Kami</h2>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Nama
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    placeholder="Nama Anda"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="email@contoh.com"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Pesan
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    rows="4"
                    placeholder="Tulis pesan Anda"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
    );
}