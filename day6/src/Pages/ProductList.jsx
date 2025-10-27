import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Table } from "react-bootstrap";
import { FaRegEye, FaEdit, FaTrash } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteProductAction,
  getAllProductsAction,
} from "../redux/slices/product";

export default function ProductList() {
  // const [products, setProducts] = useState([]);
  const [filteredProducts, setfilteredProducts] = useState([]);
  const search = useRef();
  const navigate = useNavigate();
  const { list, isLoading, error } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  let searching = () => {
    if (!search.current.value) {
      setfilteredProducts(list);
      return;
    }
    let searchedProd = list.filter((product) =>
      product.title.toLowerCase().includes(search.current.value.toLowerCase())
    );
    setfilteredProducts(searchedProd);
  };
  useEffect(() => {
    // getAllData().then((res) => {
    //   // setProducts(res.data);

    // });
    dispatch(getAllProductsAction());
  }, [dispatch]);

  useEffect(() => {
    setfilteredProducts(list);
  }, [list]);

  const handleDelete = (id) => {
    // deleteData(id).then(() => {
    //   setfilteredProducts(list.filter((product) => product.id !== id));
    // });
    dispatch(deleteProductAction(id));
  };

  if (isLoading) return <h1>Loding ....</h1>;
  if (error) return <h1>Error ....</h1>;

  return (
    <>
      <div className="w-50 container d-flex justify-content-between mt-5">
        <button
          className=" btn btn-dark px-4 py-2"
          onClick={() => navigate("/")}
        >
          Add New Product
        </button>
        <input
          className=" form-control w-75"
          type="text"
          ref={search}
          placeholder="search"
          onKeyUp={searching}
        />
      </div>
      <div>
        <Table striped bordered hover className="w-50 m-auto mt-5">
          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>{product.price} $</td>
                <td>
                  <div className="d-flex justify-content-around">
                    <Link to={`/products/${product.id}`}>
                      <FaRegEye style={{ cursor: "pointer", color: "green" }} />
                    </Link>

                    <Link to={`/products/${product.id}/edit`}>
                      <FaEdit style={{ cursor: "pointer", color: "blue" }} />
                    </Link>

                    <FaTrash
                      style={{ cursor: "pointer", color: "red" }}
                      onClick={() => handleDelete(product.id)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </>
  );
}
