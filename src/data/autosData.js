let autos = [
  {
    id: 1,
    marca: "Toyota",
    modelo: "Corolla",
    precio: 14500000,
    categoria: "Sedán",
    año: 2020,
    kilometraje: "65.000 km",
    oferta: false,
    imagen: "https://grupopana.com.pe/hubfs/Sin%20t%C3%ADtulo-2_Mesa%20de%20trabajo%201.png"
  },
  {
    id: 2,
    marca: "Honda",
    modelo: "Civic",
    precio: 13000000,
    categoria: "Sedán",
    año: 2019,
    kilometraje: "80.000 km",
    oferta: false,
    imagen: "https://mye.cl/upload/auto/173280175701_newcivicmedium.jpg"
  },
  {
    id: 3,
    marca: "Ford",
    modelo: "Mustang GT",
    precio: 36000000,
    categoria: "Deportivo",
    año: 2021,
    kilometraje: "35.000 km",
    oferta: true,
    imagen: "https://d2qldpouxvc097.cloudfront.net/image-by-path?bucket=a5-gallery-serverless-prod-chromebucket-1iz9ffi08lwxm&key=462219%2Ffront34%2Flg%2F505a5b"
  },
  {
    id: 4,
    marca: "BMW",
    modelo: "M4",
    precio: 65000000,
    categoria: "Deportivo",
    año: 2024,
    kilometraje: "12.000 km",
    oferta: false,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjJEAuT16v1j6ZgFoSnDmk5s8cOtP_0tSCLxK3uA_jI2gfpXZN7XqFsGfH4eBAh3NvjIY&usqp=CAU"
  },
];

export const getAutos = () => autos;
