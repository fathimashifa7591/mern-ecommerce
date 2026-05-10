import { useContext , useEffect} from "react";
import {ProductsContext } from "../context/ProductContext";


function Products() {
  const { products , fetchProducts} = useContext(ProductsContext);


  useEffect(()=>{
    fetchProducts();
  }, []);



  return (
    <div className="p-4 grid grid-cols-2 gap-4">
      { products.map((p) =>(
        <div key={p._id} className="border p-2 mb-2">
           <img
           src={`http://localhost:5000${p.image}`}
          alt={p.name}
          className="w-full h-40 object-cover rounded"
        />
           <h2>{p.name}</h2>
           <p>${p.price}</p>
           <p>{p.category}</p>
        </div>
      ))}
    </div>
  );
}

export default Products;