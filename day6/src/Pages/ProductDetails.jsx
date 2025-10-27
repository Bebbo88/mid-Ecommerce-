import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProductByIdAction } from "../redux/slices/product";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { current } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  // const [products, setProducts] = useState({});
  useEffect(() => {
    // getDatById(id).then((res) => {
    //   setProducts(res.data);
    // });
    dispatch(getProductByIdAction(id));
  }, [id]);
  return (
    <>
      <div className="border rounded-3 bg-light p-5 w-50 m-auto mt-5">
        <h1 className=" text-danger">
          id :<small className=" text-black"> {current.id}</small>
        </h1>
        <h1 className=" text-danger">
          Product Name :<small className=" text-black"> {current.title}</small>
        </h1>
        <h1 className=" text-danger">
          Product Price :
          <small className=" text-black"> {current.price} $</small>
        </h1>
      </div>
      <div
        className="d-flex justify-content-center mt-5"
        style={{ width: "61%" }}
      >
        <button className="btn btn-dark " onClick={() => navigate("/products")}>
          Back to Product List
        </button>
      </div>
    </>
  );
}
