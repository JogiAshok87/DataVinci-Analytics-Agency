import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  User,
  Search,
  ShoppingBag,
  Star,
  Info,
  X,
} from "lucide-react";
import img1 from "../assets/certificates/img1.png";
import img2 from "../assets/certificates/img2.png";
import img3 from "../assets/certificates/img3.png";
import img4 from "../assets/certificates/img4.png";
import img5 from "../assets/certificates/img5.png";
import img6 from "../assets/certificates/img6.png";
import variantImg1 from "../assets/variants/img1.png";
import variantImg2 from "../assets/variants/img2.png";
import variantImg3 from "../assets/variants/img3.png";
import variantImg4 from "../assets/variants/img4.png";
import variantImg5 from "../assets/variants/img5.png";
import variantImg6 from "../assets/variants/img6.png";
import variantImg7 from "../assets/variants/img7.png";

import product1 from "../assets/Beauty_bundle/img1.png";
import product2 from "../assets/Beauty_bundle/img2.png";
import spoon from "../assets/Beauty_bundle/img3.png";
import colorCombo from "../assets/Beauty_bundle/img4.png";

const crendiatals = [
  {
    image: img1,
    title: "UMF",
    description:
      "The UMF Grading system appraises natural makers found in manuka honey and assures purity and quality",
  },
  {
    image: img2,
    title: "Non-GMO",
    description:
      "Our honey cretified and in compliance with the Non-GMO Project Standard",
  },
  {
    image: img3,
    title: "Glyphosate",
    description:
      "Every batch of our honey istested in independent laboratories to ensure it is glyphosate free",
  },
  {
    image: img4,
    title: "Halal sertified by FIANZ",
    description: "The Federation of Islamic Asscoations of New Zealand(Inc)",
  },
  {
    image: img5,
    title: "Fernmark",
    description:
      "We are Fernmark accredited and approved by the NZ Government as a trusted exporter",
  },
  {
    image: img6,
    title: "MGO certified",
    description:
      "Our Independent certification shows you the exact MGO levels in our manuka honey",
  },
];

const ProductPage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  // Carousel images - replace with your actual images
  const carouselImages = [
    {
      id: 1,
      src: "https://res.cloudinary.com/dhtdkkae1/image/upload/v1756619093/modal-opener_qzuinz.png",
      alt: "Manuka Honey Jar 1",
    },
    {
      id: 2,
      src: "https://res.cloudinary.com/dhtdkkae1/image/upload/v1756619178/modal-opener_qxmsbr.png",
      alt: "Manuka Honey Jar 2",
    },
    {
      id: 3,
      src: "https://res.cloudinary.com/dhtdkkae1/image/upload/v1756619256/Item_Link_pfwibl.png",
      alt: "Manuka Honey Usage 1",
    },
    {
      id: 4,
      src: "https://res.cloudinary.com/dhtdkkae1/image/upload/v1756619312/Item_Link_b1ekv5.png",
      alt: "Manuka Honey Usage 2",
    },
    {
      id: 5,
      src: "https://res.cloudinary.com/dhtdkkae1/image/upload/v1756619350/modal-opener_s12cls.png",
      alt: "Manuka Honey Usage 3",
    },
    {
      id: 6,
      src: "https://res.cloudinary.com/dhtdkkae1/image/upload/v1756619396/modal-opener_kjyg6y.png",
      alt: "Natural Raw",
    },
    {
      id: 7,
      src: "https://res.cloudinary.com/dhtdkkae1/image/upload/v1756619434/modal-opener_plygln.png",
      alt: "",
    },
  ];

  const productVariants = [
    { size: "125g", price: "4.4oz", selected: true },
    { size: "250g", price: "8.8oz", selected: false },
    { size: "500g", price: "17.6oz", selected: false },
    { size: "1kg", price: "35.2oz", selected: false },
    { size: "125g", price: "4.4oz", selected: false },
    { size: "250g", price: "8.8oz", selected: false },
    { size: "2kg", price: "70.4oz", selected: false },
  ];

  const variantImages = [
    variantImg1,
    variantImg2,
    variantImg3,
    variantImg4,
    variantImg5,
    variantImg6,
    variantImg7,
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  return (
    <div className="bg-white font-['Segoe_UI']">
      {/* Main Product Section */}
      <div className="max-w-9xl mx-auto sm:mt-5 md:mt-20  lg:mt-20 px-4 sm:px-6 lg:px-8 py-15">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-16">
          {/* Left Column - Image Carousel */}
          <div className="space-y-6">
            {/* Main Image with Navigation */}
            <div className="relative bg-white rounded-2xl overflow-hidden aspect-square">
              <img
                src="https://res.cloudinary.com/dhtdkkae1/image/upload/v1756617857/modal-opener_aify88.png"
                alt={carouselImages[currentImageIndex].alt}
                className="w-full h-full object-cover"
              />

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md">
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md">
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            </div>

            {/* Thumbnail Grid */}
            <div className="space-y-4 hidden sm:block">
              {/* Row 1: 2 images */}
              <div className="grid grid-cols-2 gap-4">
                {carouselImages.slice(0, 2).map((image, index) => (
                  <div
                    key={image.id}
                    className={` rounded-xl overflow-hidden cursor-pointer border-2 ${
                      index === currentImageIndex
                        ? "border-purple-500"
                        : "border-gray-200"
                    }`}
                    onClick={() => setCurrentImageIndex(index)}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-[290px] h-[200px] object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Row 2: 1 image (full width) */}
              <div className="w-full">
                <div
                  className={` rounded-xl overflow-hidden cursor-pointer border-2 ${
                    2 === currentImageIndex
                      ? "border-purple-500"
                      : "border-gray-200"
                  }`}
                  onClick={() => setCurrentImageIndex(2)}>
                  <img
                    src={carouselImages[2].src}
                    alt={carouselImages[2].alt}
                    className="w-[590px] h-[200px] object-cover"
                  />
                </div>
              </div>

              {/* Row 3: 2 images */}
              <div className="grid grid-cols-2 gap-4">
                {carouselImages.slice(3, 5).map((image, index) => (
                  <div
                    key={image.id}
                    className={` rounded-xl overflow-hidden cursor-pointer border-2 ${
                      index + 3 === currentImageIndex
                        ? "border-purple-500"
                        : "border-gray-200"
                    }`}
                    onClick={() => setCurrentImageIndex(index + 3)}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Row 4: 2 images */}
              <div className="grid grid-cols-2 gap-4">
                <div
                  className={` rounded-xl overflow-hidden cursor-pointer border-2 ${
                    5 === currentImageIndex
                      ? "border-purple-500"
                      : "border-gray-200"
                  }`}
                  onClick={() => setCurrentImageIndex(5)}>
                  <img
                    src={carouselImages[5].src}
                    alt={carouselImages[5].alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className={` rounded-xl overflow-hidden cursor-pointer border-2 ${
                    6 === currentImageIndex
                      ? "border-purple-500"
                      : "border-gray-200"
                  }`}
                  onClick={() => setCurrentImageIndex(6)}>
                  <img
                    src={carouselImages[6].src}
                    alt={carouselImages[6].alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Product Details */}
          <div className="space-y-6">
            {/* Product Title */}
            <div className="text-left">
              <h1 className="text-4xl font-light text-gray-900 mb-2">
                Manuka Honey
              </h1>
              <div className="text-2xl text-gray-700">
                UMF <span className="font-semibold">24+</span>
              </div>
              <div className="text-2xl text-gray-700">
                MGO <span className="font-semibold">1122+</span>
              </div>
            </div>

            {/* Info Button */}
            <div
              className="relative flex items-center space-x-2 bg-[#E5E3E0] p-4 rounded-full w-[230px] h-[40px] cursor-pointer"
              onClick={togglePopup}>
              <Info className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">
                What is UMF and MGO?
              </span>
            </div>

            {/* Popup Overlay */}
            {isPopupOpen && (
              <div
                className="fixed inset-0 bg-transparent flex items-center justify-center z-50"
                onClick={togglePopup}>
                <div
                  className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6 relative max-h-[80vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}>
                  {/* Close Button */}
                  <button
                    onClick={togglePopup}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
                    <X className="w-5 h-5" />
                  </button>

                  {/* UMF Section */}
                  <div className="mb-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <Info className="w-4 h-4 text-[#4a9eff]" />
                      <span className="text-gray-600 text-sm font-medium">
                        What is UMF and MGO?
                      </span>
                    </div>

                    <div className="bg-[#f8f9fa] p-4 rounded-lg mb-4">
                      <p className="text-gray-800 text-sm mb-3">
                        <span className="font-semibold">UMF</span> is the
                        strength and purity rating of Manuka honey.
                      </p>

                      {/* UMF Scale */}
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-orange-500 font-medium">
                            10+
                          </span>
                          <span className="text-red-500 font-medium">15+</span>
                          <span className="text-pink-500 font-medium">20+</span>
                          <span className="text-purple-600 font-medium">
                            24+
                          </span>
                          <span className="text-blue-500 font-medium">26+</span>
                          <span className="text-green-500 font-medium">
                            28+
                          </span>
                          <span className="text-blue-700 font-medium">30+</span>
                        </div>

                        <div className="flex w-full h-2 gap-1">
                          <div className="flex-1 bg-orange-400 rounded-l-full"></div>
                          <div className="flex-1 bg-red-500"></div>
                          <div className="flex-1 bg-pink-500"></div>
                          <div className="flex-1 bg-purple-600"></div>
                          <div className="flex-1 bg-blue-500"></div>
                          <div className="flex-1 bg-green-500"></div>
                          <div className="flex-1 bg-blue-700 rounded-r-full"></div>
                        </div>
                      </div>

                      <p className="text-gray-700 text-xs">
                        The higher the number, the greater the potency and
                        rarity of Manuka honey.
                      </p>
                    </div>
                  </div>

                  {/* MGO Section */}
                  <div className="mb-6">
                    <div className="bg-[#f8f9fa] p-4 rounded-lg">
                      <p className="text-gray-800 text-sm mb-3">
                        <span className="font-semibold">MGO</span> is the key
                        natural compound that gives Manuka honey its special
                        antibacterial strength.
                      </p>

                      {/* MGO Scale */}
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-orange-500 font-medium">
                            263+
                          </span>
                          <span className="text-red-500 font-medium">514+</span>
                          <span className="text-pink-500 font-medium">
                            829+
                          </span>
                          <span className="text-purple-600 font-medium">
                            1122+
                          </span>
                          <span className="text-blue-500 font-medium">
                            1282+
                          </span>
                          <span className="text-green-500 font-medium">
                            1450+
                          </span>
                          <span className="text-blue-700 font-medium">
                            1620+
                          </span>
                        </div>

                        <div className="flex w-full h-2 gap-1">
                          <div className="flex-1 bg-orange-400 rounded-l-full"></div>
                          <div className="flex-1 bg-red-500"></div>
                          <div className="flex-1 bg-pink-500"></div>
                          <div className="flex-1 bg-purple-600"></div>
                          <div className="flex-1 bg-blue-500"></div>
                          <div className="flex-1 bg-green-500"></div>
                          <div className="flex-1 bg-blue-700 rounded-r-full"></div>
                        </div>
                      </div>

                      <p className="text-gray-700 text-xs">
                        The higher the number, the higher the antibacterial
                        properties in the honey.
                      </p>
                    </div>
                  </div>

                  {/* Close Button */}
                  <div className="text-center">
                    <button
                      onClick={togglePopup}
                      className="text-gray-500 text-sm underline hover:text-gray-700">
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center">
              {/* Product Name */}
              <div>
                <h2 className="text-lg font-medium text-gray-600 font-['Segoe_UI']">
                  The Optimiser
                </h2>
              </div>

              {/* Reviews */}
              <div className="flex items-center space-x-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">823 REVIEWS</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-700  font-['Segoe_UI'] font-normal text-[18px] leading-[27px] tracking-normal align-middle">
              For those times in life when quality comes first. This pure UMF™
              24+ Manuka Honey is powerfully active, sourced from wild and
              rugged locations around Aotearoa New Zealand and great for almost
              all uses. It has a full, delicious flavour and your body will love
              you for it.
            </p>

            {/* Certification Badges */}
            <div className="md:flex items-center space-x-4 hidden sm:block">
              <img
                src={img1}
                alt="Certification Badge 1"
                className="h-20 w-auto"
              />
              <img
                src={img2}
                alt="Certification Badge 2"
                className="h-20 w-auto"
              />
              <img
                src={img3}
                alt="Certification Badge 3"
                className="h-20 w-auto"
              />
              <img
                src={img4}
                alt="Certification Badge 4"
                className="h-20 w-auto"
              />
              <img
                src={img5}
                alt="Certification Badge 5"
                className="h-20 w-auto"
              />
              <img
                src={img6}
                alt="Certification Badge 6"
                className="h-20 w-auto"
              />
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                SIZE (SELECT ONE)
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Variant: 125g | 4.4oz
              </p>

              <div className="grid grid-cols-4 gap-3">
                {productVariants.map((variant, index) => (
                  <div
                    key={index}
                    className={`border-2 rounded-lg p-4 cursor-pointer text-center ${
                      index === selectedVariant
                        ? "border-orange-400"
                        : "border-gray-200"
                    }`}
                    onClick={() => setSelectedVariant(index)}>
                    <img
                      src={variantImages[index]}
                      alt={`Variant ${index + 1}`}
                      className="w-full h-auto mb-2"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Options */}
            <div className="w-full">
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                PAYMENT OPTIONS (SELECT ONE)
              </h3>
              <div className="bg-[#F2F2F2] p-4  rounded-md flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 ">
                  <button className="bg-orange-400 h-15 text-white py-2 px-6 rounded-full font-medium flex justify-between items-center">
                    <p>One time purchase</p>
                    <div>
                      <span className="text-lg">$55.68</span>
                      <br />
                      <span className="text-sm">USD</span>
                    </div>
                  </button>
                  <button className="bg-white h-15 text-gray-700 py-3 px-6 rounded-full font-medium flex justify-between items-center">
                    <div>
                      <p> Subscribe & save</p>
                      <p> 20%</p>
                    </div>
                    <p>
                      <span className="text-lg">$44.70</span>
                      <br />
                      <span className="text-sm">USD</span>
                    </p>
                  </button>
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <Info className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    What is a Subscription?
                  </span>
                </div>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div>
              <div className="flex justify-between items-center space-x-4 mb-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    SELECT QUANTITY
                  </h3>
                  <div className="flex items-center bg-orange-100 rounded-full">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center text-orange-600 hover:bg-orange-200 rounded-l-full">
                      -
                    </button>
                    <span className="w-12 text-center text-orange-600 font-medium">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center text-orange-600 hover:bg-orange-200 rounded-r-full">
                      +
                    </button>
                  </div>
                </div>

                <button className="mt-6 flex-1 bg-gray-800 text-white py-2 px-6 rounded-full font-medium hover:bg-gray-900">
                  ADD TO CART
                </button>
              </div>
            </div>

            {/* Beauty Bundle */}
            <div className="border-t border-gray-200 pt-4 bg-gray-200 rounded-lg p-2 lg:flex justify-between items-start hidden sm:block">
              {/* Left Section */}
              <div className="flex-1">
                {/* Header */}
                <div className="flex items-center justify-center mb-4 space-x-4">
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-gray-900">
                    Beauty Bundle
                  </span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>

                {/* Product Images */}
                <div className="flex items-center justify-center space-x-6 mb-4">
                  <div className="w-15 h-15 flex items-center justify-center bg-white rounded-md">
                    <img
                      src={product1}
                      alt="UMF 20+"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-2xl text-gray-400">+</span>
                  <div className="w-15 h-15 flex items-center justify-center bg-white rounded-md">
                    <img
                      src={product2}
                      alt="UMF 24+"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-2xl text-gray-400">+</span>
                  <div className="w-15 h-15 flex items-center justify-center bg-white rounded-md">
                    <img
                      src={spoon}
                      alt="Wooden Spoon"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Labels + Dropdowns */}
                <div className="grid grid-cols-3 gap-6 text-center text-sm">
                  <div>
                    <div className="font-medium">UMF 20+</div>
                    <select className="mt-1 border border-gray-300 rounded-md px-2 py-1 text-sm">
                      <option>250g</option>
                      <option>500g</option>
                    </select>
                  </div>
                  <div>
                    <div className="font-medium">UMF 24+</div>
                    <select className="mt-1 border border-gray-300 rounded-md px-2 py-1 text-sm">
                      <option>250g</option>
                      <option>500g</option>
                    </select>
                  </div>
                  <div>
                    <div className="font-medium">Wooden Spoon</div>
                    <div className="mt-1 text-gray-600">Included</div>
                  </div>
                </div>
              </div>

              {/* Right Section */}
              <div className="ml-3 mt-8 flex flex-col items-end justify-center">
                {/* Pricing */}
                <div className="text-sm mb-4">
                  <span className="text-gray-500 line-through">
                    $478.75 USD
                  </span>
                  <span className="text-xl font-medium text-gray-900 ml-2">
                    $430.88 USD
                  </span>
                  <span className="text-green-600 ml-2">Save 10%</span>
                </div>

                {/* Button */}
                <button className="bg-gray-800 text-white px-2 py-2 h-10 rounded-md font-medium hover:bg-gray-900">
                  ADD BUNDLE TO CART
                </button>
              </div>
            </div>

            {/* Rewards Program */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                {/* <div className="w-6 h-6 bg-purple-600 rounded-full"></div> */}
                <img src={colorCombo} alt="colorCombo" className="w-6 h-6" />
                <p className="text-sm text-gray-700 mt-2">
                  Colourclub members earn up to{" "}
                  <span className="font-bold text-orange-600 bg-white rounded-full p-2">
                    56
                  </span>{" "}
                  reward points when buy this item. Sign up or log in
                </p>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gray-200">
              <div className="flex flex-col items-start">
                <h3 className="font-medium text-gray-900 mb-2">DELIVERY</h3>
                <p className="text-sm text-gray-600">
                  FREE DELIVERY ON ORDERS OVER $30
                </p>
              </div>
              <div className="flex flex-col items-start">
                <h3 className="font-medium text-gray-900 mb-2">
                  ESTIMATED DELIVERY DATE
                </h3>
                <p className="text-sm text-gray-600">Jun 9 - Jun 13 to</p>
              </div>
            </div>

            <div className="pt-4">
              {/* After Pay */}
              <h3 className="font-medium text-gray-900 mb-2">AFTER PAY</h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  or 4 interest-free payments of $13.97 with
                </span>
                <div className="bg-green-100 px-2 py-1 rounded text-xs font-bold text-green-700 flex items-center">
                  <span className="mr-1">🅂</span> Afterpay
                </div>
                <Info className="w-4 h-4 text-gray-400" />
              </div>

              {/* UMF Scale */}
              <div className="pt-6 border-t border-gray-200">
                <h3 className="font-medium text-gray-900 mb-4">UMF™ SCALE</h3>
                <div className="flex justify-between text-xs text-gray-600 mb-2">
                  <span>UMF™ 10+</span>
                  <span>UMF™ 15+</span>
                  <span>UMF™ 20+</span>
                  <span className="text-purple-600 font-bold">UMF™ 24+</span>
                  <span>UMF™ 26+</span>
                  <span>UMF™ 28+</span>
                  <span>UMF™ 30+</span>
                </div>

                {/* Colored Underlines */}
                <div className="flex justify-between">
                  <span className="border-b-2 border-orange-400 flex-1 mx-1"></span>
                  <span className="border-b-2 border-red-400 flex-1 mx-1"></span>
                  <span className="border-b-2 border-pink-500 flex-1 mx-1"></span>
                  <span className="border-b-2 border-purple-600 flex-1 mx-1"></span>
                  <span className="border-b-2 border-cyan-500 flex-1 mx-1"></span>
                  <span className="border-b-2 border-green-500 flex-1 mx-1"></span>
                  <span className="border-b-2 border-blue-600 flex-1 mx-1"></span>
                </div>
              </div>

              {/* Taste Profile */}
              <div className="pt-6">
                <h3 className="font-medium text-gray-900 mb-4">
                  TASTE PROFILE
                </h3>
                <div className="relative">
                  <div className="flex justify-between text-xs text-gray-600 mb-2">
                    <span>Clean & Intense</span>
                    <span>Bold & Intense</span>
                  </div>

                  {/* Gradient Bar */}
                  <div className="relative w-full h-1 rounded-full bg-gradient-to-r from-orange-400 via-purple-500 to-blue-600">
                    {/* Draggable Knob */}
                    <div className="absolute left-1/2 -top-2 w-4 h-4 bg-gray-800 rounded-full cursor-pointer"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*Mobile crendiatals */}
          <div className="block md:hidden">
            <h1 className="text-2xl font-medium mb-2">CREDENTIALS</h1>
            <div className="grid grid-cols-2 gap-2">
              {crendiatals.map((certificate, index) => (
                <div
                  key={index}
                  className="bg-gray-200 p-2 flex flex-col justify-center items-center">
                  <img
                    src={certificate.image}
                    alt="certificate"
                    className="h-15 w-15"
                  />
                  <h3 className="font-medium">{certificate.title}</h3>
                  <p>{certificate.description}</p>
                </div>
              ))}
            </div>
            <button className="bg-gray-300 p-2 rounded-md mt-4">Find More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
