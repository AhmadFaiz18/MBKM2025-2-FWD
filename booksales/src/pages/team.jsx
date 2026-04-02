function Team() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Meet Our Team</h1>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        <div className="col">
          <div className="card h-100 text-center">
            <img src="https://via.placeholder.com/150" className="card-img-top rounded-circle mx-auto mt-3" alt="Team 1" style={{width: '150px'}} />
            <div className="card-body">
              <h5 className="card-title">Ahmad Faiz</h5>
              <p className="card-text">Frontend Developer</p>
            </div>
          </div>
        </div>
        {/* Tambahkan anggota tim lain */}
      </div>
    </div>
  );
}

export default Team;