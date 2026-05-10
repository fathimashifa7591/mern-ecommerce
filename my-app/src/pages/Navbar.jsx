import { Link } from "react-router-dom";
import { useState } from "react";


function Navbar() {
  const [search , setSearch ] = useState("");
  const [category ,setCategory] = useState("");
  const [sort , setSort ] = useState("");

 
const handleSearch = (e) =>{
  e.preventDefault();
  console.log(search , category , sort);
}


  return(
    <div className="flex ">
     
      {/* Search + Filters */}
  <form onSubmit = {handleSearch} className="flex gap-2 items-center border-gray-400" >
       <div>
        {/* Search */}
        <input  
           type="text"
           placeholder="Search..."
           className="p-2 rounded text-black bg-pink-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
       </div>
        {/* Category Dropdown */}
        <select
           className="p-2 rounded text-black-500 border border-grey-500"
           value= {category}
           onChange= {(e) => setCategory(e.target.value)}
           >
            <option value=""  >All</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="bags">Bags</option>
            <option value="shoes">Shoes</option>

        </select>

        {/* Sort Dropdown */}
        <select
           className="p-2 rounded text-black border "
           value= {sort}
           onChange={(e) => setSort(e.target.value)}
           >
             <option value="">Sort</option>
              <option value="">Price Low to High</option>
               <option value="">Price High to Low</option>
           </select>
   </form>
      <Link 
             to="/add-product" 
             className="bg-green-400 px-4 py-2 rounded text-white"
        >
            + Add Product
       </Link>

  </div>
  );
}

export default Navbar;





