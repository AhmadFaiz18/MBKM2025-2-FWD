export default function Team(){
    return(
    <>
    {/* TEAM SECTION */}
      <section id="team" className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-4">Kenali Tim Kami</h2>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {[{ name: "Alice" }, { name: "Bob" }, { name: "Charlie" }].map(
              (member, idx) => (
                <div className="col" key={idx}>
                  <div className="card h-100 shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title">{member.name}</h5>
                      <p className="card-text">
                        Anggota tim kami yang berdedikasi untuk membuat semuanya
                        mungkin.
                      </p>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </>
    );
}