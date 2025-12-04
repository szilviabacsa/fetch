function fetching(id){
    fetch(`https://surveys-5jvt.onrender.com/api/cars/${id}`)
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(car => {
    console.log(car);
    megjelenites(car);
  })
  .catch(error => {
    console.error('There was a problem with the fetch operation:\n', error);
    megjelenites({id, model: "nincs ilyen adat"});
  });
}

function megjelenites(car){
    document.getElementById("id").textContent = car.id;
    document.getElementById("model").textContent = car.model;
    document.getElementById("brand").textContent = car.brand;
    document.getElementById("year").textContent = car.year
}

function kereses(){
    id = document.getElementById("userID").value
    fetching(id);
}