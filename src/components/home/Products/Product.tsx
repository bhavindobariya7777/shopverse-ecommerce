import React from "react";
import { motion } from "framer-motion";
import { BsSuitHeartFill } from "react-icons/bs";
import { GiReturnArrow } from "react-icons/gi";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineLabelImportant } from "react-icons/md";
import Image from "../../designLayouts/Image";
import Badge from "./Badge";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/shopverseSlice";
import type { Product as ProductType, AppDispatch } from "../../../types";

interface ProductProps {
  _id: string | number;
  img: string;
  productName: string;
  price: string | number;
  color: string;
  badge: boolean;
  des: string;
}

const Product: React.FC<ProductProps> = (props) => {
  const dispatch = useDispatch<AppDispatch>();
  const _id = props.productName;
  const idString = (_id: string | number) => {
    return String(_id).toLowerCase().split(" ").join("");
  };
  const rootId = idString(_id);

  const navigate = useNavigate();
  const productItem = props;
  const handleProductDetails = () => {
    navigate(`/product/${rootId}`, {
      state: {
        item: productItem,
      },
    });
  };
  return (
    <motion.div 
      className="w-full relative group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5 }}
    >
      <div className="max-w-80 max-h-80 relative overflow-y-hidden">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <Image className="w-full h-full" imgSrc={props.img} />
        </motion.div>
        <motion.div 
          className="absolute top-6 left-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          {props.badge && <Badge text="New" />}
        </motion.div>
        <motion.div 
          className="w-full h-32 absolute bg-white -bottom-[130px] group-hover:bottom-0 duration-700"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ul className="w-full h-full flex flex-col items-end justify-center gap-2 font-titleFont px-2 border-l border-r">
            <motion.li 
              className="text-[#767676] hover:text-primeColor text-sm font-normal border-b-[1px] border-b-gray-200 hover:border-b-primeColor flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-300 w-full"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              Compare
              <span>
                <GiReturnArrow />
              </span>
            </motion.li>
            <motion.li
              onClick={() =>
                dispatch(
                  addToCart({
                    _id: props._id,
                    productName: props.productName,
                    quantity: 1,
                    img: props.img,
                    badge: props.badge,
                    price: props.price,
                    color: props.color,
                    des: props.des,
                  })
                )
              }
              className="text-[#767676] hover:text-primeColor text-sm font-normal border-b-[1px] border-b-gray-200 hover:border-b-primeColor flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-300 w-full"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              Add to Cart
              <span>
                <FaShoppingCart />
              </span>
            </motion.li>
            <motion.li
              onClick={handleProductDetails}
              className="text-[#767676] hover:text-primeColor text-sm font-normal border-b-[1px] border-b-gray-200 hover:border-b-primeColor flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-300 w-full"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              View Details
              <span className="text-lg">
                <MdOutlineLabelImportant />
              </span>
            </motion.li>
            <motion.li 
              className="text-[#767676] hover:text-primeColor text-sm font-normal border-b-[1px] border-b-gray-200 hover:border-b-primeColor flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-300 w-full"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              Add to Wish List
              <span>
                <BsSuitHeartFill />
              </span>
            </motion.li>
          </ul>
        </motion.div>
      </div>
      <motion.div 
        className="max-w-80 py-6 flex flex-col gap-1 border-[1px] border-t-0 px-4"
        whileHover={{ backgroundColor: "#f9f9f9" }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center justify-between font-titleFont">
          <h2 className="text-lg text-primeColor font-bold">
            {props.productName}
          </h2>
          <motion.p 
            className="text-[#767676] text-[14px]"
            whileHover={{ scale: 1.1, color: "#2c3e50" }}
            transition={{ duration: 0.2 }}
          >
            ${props.price}
          </motion.p>
        </div>
        <div>
          <p className="text-[#767676] text-[14px]">{props.color}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Product;
