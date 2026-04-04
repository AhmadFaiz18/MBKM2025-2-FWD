export default function Hero() {
    return (
        <>
        {/* HOME / HERO SECTION */}
        <section id="home" className="container col-xxl-8 px-4 py-5">
            <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
            <div className="col-10 col-sm-8 col-lg-6">
                <img
                src="src/assets/Hero-book.jpg"
                className="d-block mx-lg-auto img-fluid rounded-5"
                alt="Hero"
                width="1000"
                height="1000"
                loading="lazy"
                />
            </div>
            <div className="col-lg-6">
                <h1 className="display-5 fw-bold lh-1 mb-3">
                Temukan Buku Favoritmu Berikutnya
                </h1>
                <p className="lead">
                Jelajahi koleksi buku kami, dari best seller hingga karya
                tersembunyi. Belanja online dan nikmati pengiriman cepat langsung
                ke rumahmu.
                </p>
                <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                <button className="btn btn-primary btn-lg px-4 me-md-2">
                    Belanja Sekarang
                </button>
                <button className="btn btn-outline-secondary btn-lg px-4">
                    Pelajari Lebih Lanjut
                </button>
                </div>
            </div>
            </div>
        </section>
        </>
    );
}