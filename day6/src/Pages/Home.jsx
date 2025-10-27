import React, { useEffect } from "react";
import { useRef } from "react";
import Form from "react-bootstrap/Form";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addProductAction,
  getProductByIdAction,
  updateProductAction,
} from "../redux/slices/product";
// import { useSelector } from "react-redux";

export default function Home() {
  const { id } = useParams();
  const title = useRef();
  const price = useRef();
  const navigate = useNavigate();
  const { current } = useSelector((state) => state.product);

  const dispatch = useDispatch();

  useEffect(() => {
    if (id) {
      // getDatById(id)
      //   .then((res) => {
      //     title.current.value = res.data.title;
      //     price.current.value = res.data.price;
      //   })
      //   .catch((err) => {
      //     console.error(err);
      //   });
      dispatch(getProductByIdAction(id));
    } else {
      if (title.current) title.current.value = "";
      if (price.current) price.current.value = "";
    }
  }, [id]);

  useEffect(() => {
    if (id && current) {
      if (title.current) title.current.value = current.title || "";
      if (price.current) price.current.value = current.price || "";
    }
  }, [current, id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.current.value === "" || price.current.value === "") {
      return;
    }
    const newProduct = {
      title: title.current.value,
      price: price.current.value,
    };
    try {
      if (id) {
        dispatch(updateProductAction({ id, newProd: newProduct }));
        alert(" Product Updated Successfully");
        navigate("/products");
        return;
      }

      dispatch(addProductAction(newProduct));
      alert(" Product Added Successfully");
      navigate("/products");

      title.current.value = "";
      price.current.value = "";
    } catch (err) {
      console.error(" Error adding product:", err);
    }
  };

  return (
    <>
      <Form onSubmit={handleSubmit} className="m-auto w-50 mt-5">
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Product Name</Form.Label>
          <Form.Control type="text" placeholder="Enter Name" ref={title} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Product Price</Form.Label>
          <Form.Control type="number" placeholder="Enter Price" ref={price} />
        </Form.Group>

        <button className="btn btn-dark mt-4">
          {id ? "Save" : "Add Product"}
        </button>
      </Form>
    </>
  );
}
