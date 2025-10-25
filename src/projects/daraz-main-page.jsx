import React from 'react';
import "./daraz-main-page.css";

const ProductsData = [
  {
    productImage: "https://img.drz.lazcdn.com/static/pk/p/c30c48b9f8ef9d1674fa8a842a7539c6.png_400x400q80.png_.avif",
    productTitle: "Bicycle Lights 5 LED Power Beam Torch Flashlight Bike...",
    productprice: "Rs. 579"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/4b2292d5a9a7b6ea001db95865e52419.jpg_720x720q80.jpg_.webp",
    productTitle: "Rivaj UK Vitamin C Face Serum for men's and women's ...",
    productprice: "Rs. 890"
  },{
    productImage: "https://img.drz.lazcdn.com/g/kf/S2c1c0d4006844dc8a0180517f65aada1e.jpg_720x720q80.jpg_.webp",
    productTitle: "BURNOUT.PK NEW TRENDY WINTER COLLECTION ...",
    productprice: "Rs. 1,099"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/da7f349a476fa25735d7bc389db0a1b6.jpg_720x720q80.jpg_.webp",
    productTitle: "3pcs ~ 2pcs Motivational Water Bottle With Straw, ...",
    productprice: "Rs. 1,199"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/0a865685cb00e6ead2f152e4a9e6b2aa.jpg_720x720q80.jpg_.webp",
    productTitle: "Lifestyle Glory Brand Butterflies and Sweet Home ...",
    productprice: "Rs. 99"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/63476ef627fd4a86278e5d55d450b7a1.png_720x720q80.png_.webp",
    productTitle: "Golden Pearl Urgent Facial Fruity 75 ml Tube ...",
    productprice: "Rs. 291"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/05dc78fd59e9dd2150fa6f4d146628c1.jpg_720x720q80.jpg_.webp",
    productTitle: "Audionic® Airbud 550 Quad MIC ENC Earbuds, ...",
    productprice: "Rs. 4,159"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/f345ac0cd557c417e73083520ce40555.jpg_720x720q80.jpg_.webp",
    productTitle: "OKS® W26 Pro Max DT900 Ultra, H20 Ultra, ...",
    productprice: "Rs. 899"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/5bf39d5677d2359b83757aaa12cb7b1b.jpg_720x720q80.jpg_.webp",
    productTitle: "BAGSTREET Fashion Sling Bag With Combination ...",
    productprice: "Rs. 2,750"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/9aafceb7719de628be5bcdc703bd395b.jpg_720x720q80.jpg_.webp",
    productTitle: "HISTRO 5-60 kg Plastic Hand Grip Strengthener ...",
    productprice: "Rs. 399"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/71cc1804d7742612223a7101c6ff7fa6.jpg_720x720q80.jpg_.webp",
    productTitle: "Lenovo Thinkpad T470 - Core i5 7th Generation ...",
    productprice: "Rs. 48,499"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/2ccd4d1fd3912236f695a27cd6b1f86d.png_720x720q80.png_.webp",
    productTitle: "Zero® Crown Smartwatch 1.43 Ultra AMOLED Screen ...",
    productprice: "Rs. 11,999"
  },{
    productImage: "		https://img.drz.lazcdn.com/g/kf/S412a76c8a5da4ea7a1f0c17ba5fac3a45.jpg_720x720q80.jpg_.webp",
    productTitle: "NEW TRENDY WINTER COLLECTION PRINTED BLACK ...",
    productprice: "Rs. 944"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/76a9c5845f506c19344a4258bf7bf53e.jpg_720x720q80.jpg_.webp",
    productTitle: "Asus ROG BP1501 39.62 cm (15.6-inch) Gaming Laptop ...",
    productprice: "Rs. 3,199"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/649766e7060b538b271e33d03ea74979.jpg_720x720q80.jpg_.webp",
    productTitle: "DAN TECHNOLOGY High Quality 3 in 1 Mini Car Vacuum ...",
    productprice: "Rs. 1,999"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/b2f44c492ba25ea89a5240f18679c965.jpg_720x720q80.jpg_.webp",
    productTitle: "Eldorado Anti Blue Light Proof Radiation Computer ...",
    productprice: "Rs. 249"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/731c4551bf31748dd4a714d7f0e37d55.jpg_720x720q80.jpg_.webp",
    productTitle: "RAF Electric Stove for cooking, Hot Plate heat up ...",
    productprice: "Rs. 1,548"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/b24df4a9986a0e8fc94c5685d46d44fa.jpg_720x720q80.jpg_.webp",
    productTitle: "Leather Gloves for Men Women| Winter Warm Gloves for Bikers ...",
    productprice: "Rs. 599"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/b02ffc402fe8026298c17288aa2e382e.jpg_720x720q80.jpg_.webp",
    productTitle: "TECNO SPARK Go 1 4GB RAM 128GB ROM 6.67 Display ...",
    productprice: "Rs. 27,499"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/b997e3875947422cc7eb46cd02d7de44.png_720x720q80.png_.webp",
    productTitle: "Bubble Gun Bubble Machine Gun 25/29/32/69 Holes ...",
    productprice: "Rs. 899"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/8c1d52c1dc5c6aa4d9828a3d01c787b6.jpg_720x720q80.jpg_.webp",
    productTitle: "HP ELITEBOOK 840-G5 ( TOUCH SCREEN ) 8TH GENERATION ...",
    productprice: "Rs. 84,999"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/e06ab60629bef9984efd065864e3f947.png_720x720q80.png_.webp",
    productTitle: "Power Station Sigma Power Bank 50000mAh PD-50 ...",
    productprice: "Rs. 18,399"
  },{
    productImage: "		https://img.drz.lazcdn.com/static/pk/p/dc51e1ecc9cc69600169760431d64396.jpg_720x720q80.jpg_.webp",
    productTitle: "Galaxy A06 4GB RAM 128GB ROM 6.7 Display 5000mAh ...",
    productprice: "Rs. 29,499"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/c9d47feab6b0881611f65963b0b4e2e6.png_720x720q80.png_.webp",
    productTitle: "PEL Refrigerator | Ultra InverterOn Glass Door ...",
    productprice: "Rs. 122,900"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/e0c9297cbf6d4c0f4d2e4d9b6a4fec48.jpg_720x720q80.jpg_.webp",
    productTitle: "Men's Running Shoes Men's Slip-on Shoes Tennis ...",
    productprice: "Rs. 1,099"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/7a790798eeef57875a89585dfaaa68e4.png_720x720q80.png_.webp",
    productTitle: "FunBug 7 Light Breathing Gaming Mouse RGB Cheap ...",
    productprice: "Rs. 697"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/8cbb76347676863a3e3d52c6f8682e35.jpg_720x720q80.jpg_.webp",
    productTitle: "FRAKIN Portable Water Bottle Pump, Universal Bottle ...",
    productprice: "Rs. 1,250"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/65c01f838b03731af04c29cd7cda6fec.png_720x720q80.png_.webp",
    productTitle: "【Like NEW】 FunBug Professional K2 Gaming Headphones ...",
    productprice: "Rs. 2,560"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/7793b00fb5433123a431a36490456c10.jpg_720x720q80.jpg_.webp",
    productTitle: "Light Breathable Upper Sports Shoes Men's Sneakers Shoes ...",
    productprice: "Rs. 1,099"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/062225b418991cfcbee26f2731025f5c.jpg_720x720q80.jpg_.webp",
    productTitle: "Oks D20 & T900 Series 8 T900 Pro Ultra D20 Smart Watch ...",
    productprice: "Rs. 1,299"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/acef6d680ee8f0dceb3626d4f26dc677.jpg_720x720q80.jpg_.webp",
    productTitle: "F9 TWS M10 Earbuds Bluetooth 5.1 Earphones 3500mAh ...",
    productprice: "Rs. 689"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/b63043c750ce8e3f1f681785f3ccb8ad.jpg_720x720q80.jpg_.webp",
    productTitle: "Two layer Jewelry organizer Box (Imported) - Women ...",
    productprice: "Rs. 783"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/c7cf81fc04e64554b5507fb480e44c2f.jpg_720x720q80.jpg_.webp",
    productTitle: "Slippers For Men casual Walking Slippers For men ...",
    productprice: "Rs. 899"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/5bbf30d0f356e0d89514e81219437e93.jpg_720x720q80.jpg_.webp",
    productTitle: "Apple iPhone XS MAX 256GB - PTA APPROVED Factory ...",
    productprice: "Rs. 87,699"
  },{
    productImage: "https://static-01.daraz.pk/p/d1bbda6cef47c2937ac6fa91c47e0684.jpg",
    productTitle: "Aybeez - Classic Men's Varsity Jacket with Iconic ...",
    productprice: "Rs. 1,499"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/3346ab3233d3da8087c2b0389e9d7ba4.jpg_720x720q80.jpg_.webp",
    productTitle: "The Vintage Clothing Pack of 5 plain half sleeves ...",
    productprice: "Rs. 1,801"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/29dd3e97b124792e933766c30fd9db97.jpg_720x720q80.jpg_.webp",
    productTitle: "20 inch kids bicycle Free Style BMX, Cycle for boys ...",
    productprice: "Rs. 39,500"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/a20ecaa899144a07e6c02504fae65777.jpg_720x720q80.jpg_.webp",
    productTitle: "REVIBE - Black Trendy Jacket For Men - Comfortable PU ...",
    productprice: "Rs. 1,699"
  },{
    productImage: "https://img.drz.lazcdn.com/g/kf/S49f5fe5b68a3490dafcd9218ba0d3b52O.jpg_720x720q80.jpg_.webp",
    productTitle: "New winter collection JAGUAR printed track suit for mens ...",
    productprice: "Rs. 2,057"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/ce521df671252771019b27e0904c2f3d.jpg_720x720q80.jpg_.webp",
    productTitle: "Black Trendy Printed Tracksuit For Men and Boys - Soft ...",
    productprice: "Rs. 899"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/bf19c3d7e566b72bc5bab05c4d137ff1.jpg_720x720q80.jpg_.webp",
    productTitle: "REVIBE - Grey Blessed Printed Tracksuit For Girls & Womens ...",
    productprice: "Rs. 1,349"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/34b859ecd35b22b1133d06038dbe0ab4.jpg_720x720q80.jpg_.webp",
    productTitle: "Apple iPhone 11 - 64 GB - PTA APPROVED ...",
    productprice: "Rs. 98,499"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/7600fe8188821f6e8471a4399de4c4b7.png_720x720q80.png_.webp",
    productTitle: "New inPods 12 True Wireless earbuds Stereo BT V5.0 Dual ...",
    productprice: "Rs. 791"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/ae15cdb9e94e282f6115cd4b5ddd6f22.jpg_720x720q80.jpg_.webp",
    productTitle: "Professional Hair Dryer Machine Hot and Cold Air ...",
    productprice: "Rs. 1,699"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/de0f69de2bd78654933867eae1504461.jpg_720x720q80.jpg_.webp",
    productTitle: "Haier 40 Google LED / TV K800 Series / H40K800FXS ...",
    productprice: "Rs. 71,748"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/66f9253fda8cf7c4873774fa2d0fffec.jpg_720x720q80.jpg_.webp",
    productTitle: "Ultra Big Display Comfortable Straps Ultra LED Watch Digital ...",
    productprice: "Rs. 449"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/36d125d9dbb4f97abccb9dc80fe9e1c6.jpg_720x720q80.jpg_.webp",
    productTitle: "Original Casio - MTP-1374D-7AVDF - Stainless Steel Watch for Men ...",
    productprice: "Rs. 18,915"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/0f793191bf0967496c0b8c8f6f5b74ad.jpg_720x720q80.jpg_.webp",
    productTitle: "UCUC for Redmi Note 12 4G Back Cover Solid Color Ladder Camera ...",
    productprice: "Rs. 657"
  },{
    productImage: "	https://img.drz.lazcdn.com/static/pk/p/3201225ca8a788737881842dcd560fce.jpg_720x720q80.jpg_.webp",
    productTitle: "Double Battery 24volt Hammer Hilti Electric Drill Machine Wireless ...",
    productprice: "Rs. 7,699"
  },{
    productImage: "https://img.drz.lazcdn.com/static/pk/p/3a9eaa3729780474b24fb4fc6ae51114.jpg_720x720q80.jpg_.webp",
    productTitle: "Echelon P9 Wireless Bluetooth Headphones With Mic Noise ...",
    productprice: "Rs. 1,099"
  }

  // ... (your other products)
];

function Product(props) {
  return (
    <div className="product">
      <img src={props.productImage} alt="product" />
      <p>{props.productTitle}</p>
      <h5>{props.productprice}</h5>
    </div>
  );
}

function MainPage() {
  return (
    <div>
      <h1>Daraz</h1>
      <div className="products">
        {ProductsData.map((item, index) => (
          <Product key={index} {...item} />
        ))}
      </div>
    </div>
  );
}

export default MainPage;
