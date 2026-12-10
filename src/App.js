import { useEffect, useState } from "react";
import BookingSummary from "./Component/BookingSummary";
import GuestDetails from "./Component/GuestDetails";
import Child from "./Component/PropDrilling/Child";
import GrandParent from "./Component/PropDrilling/GrandParent";
import SetterBatch from "./Component/SetterBatch/SetterBatch";
import "./styles.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [carts, setCarts] = useState([]);
  const [guestName, setGuestName] = useState("");
  //Exmaple of the state mutating
  const [guestData, setGuestData] = useState([
    "Rutuja", "Tanmay"
  ]);


  useEffect(() => {
    setGuestData([...guestData, "Pallavi"]);
  }, [])

  //Example of the Promise All
  const fetchUsers = "https://dummyjson.com/users";
  const fetchProducts = "https://jsonfakery.com/products";
  const fetchCarts = "https://dummyjson.com/carts";

  const handleDetails = async () => {
    try {
      const [usersData, productsData, cartsData] = await Promise.all([
        fetch(fetchUsers),
        fetch(fetchProducts),
        fetch(fetchCarts)
      ])

      if (!usersData.ok) {
        console.log("User API not working");
      } else {
        const UserlistData = await usersData.json();
        setUsers(UserlistData.users);
      }

      if (!productsData.ok) {
        console.log("Products API not working");
      } else {
        const ProductListData = await productsData.json();
        setProducts(ProductListData);
      }

      if (!cartsData.ok) {
        console.log("Carts API not working");
      } else {
        const CartListData = await cartsData.json();
        setCarts(CartListData.carts);
      }
    }
    catch (error) {
      console.log("")
    }
  }

  useEffect(() => {
    handleDetails();
  }, [])

  return (
    <div className="App">
      <div style={{ display: "flex", gap: "20px" }}>

        {/* Users Column */}
        <div>
          <h2>Users</h2>
          {users.map((user) => (
            <p key={user.id}>
              {user.firstName} {user.lastName}
            </p>
          ))}
        </div>

        {/* Products Column */}
        <div>
          <h2>Products</h2>
          {products.map((product) => (
            <p key={product.id}>
              {product.name}
            </p>
          ))}
        </div>

        {/* Carts Column */}
        <div>
          <h2>Carts</h2>
          {carts.map((cart) => (
            <div key={cart.id}>
              <h3>Cart ID: {cart.id}</h3>

              {cart.products.map((product) => (
                <p key={product.id}>
                  Product Name: {product.title}
                </p>
              ))}
            </div>
          ))}
        </div>

      </div>
      {/* State lifting example */}
      <GuestDetails
        guestName={guestName}
        setGuestName={setGuestName}
      />
      <BookingSummary
        guestName={guestName}
      />
          
      {/* Mutating State */}
      {guestData.map((guest, index) => (
        <p key={index}>{guest}</p>
      ))}

      {/* Prop Drilling */}
      <GrandParent data="Guest List Data" />

      {/* What happens when you call a state setter three times in one click handler? */}
      <SetterBatch />
    </div>
  );
}
