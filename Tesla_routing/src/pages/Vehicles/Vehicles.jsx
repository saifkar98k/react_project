
import "./Vehicles.css";

// Product Component
function Product({ image, name, price }) {
  return (
    <div className="product-card">

      <img src={image} alt={name} />

      <h2>{name}</h2>

      <p>{price}</p>

      <button>Explore</button>
      <button>Order</button>

    </div>
  );
}

// Vehicles Component
function Vehicles() {

  const products = [
    {
      id: 1,
      name: "Model S",
      price: "Starting at $94,990",
      image: "https://static-assets.tesla.com/configurator/compositor?context=design_studio_2?&bkba_opt=1&view=FRONT34&size=600&model=ms&options=$MDLS,$MTS11,$PMNG,$WS90,$APFS,$SC04,$CPF0,$ICC00,$ST1Y&crop=1200,675,360,180"
    },
    {
      id: 2,
      name: "Model 3",
      price: "Starting at $38,990",
      image: "https://static-assets.tesla.com/configurator/compositor?context=design_studio_2?&bkba_opt=1&view=STUD_3QTR&size=600&model=m3&options=$APFS,$DV2W,$IN3BB,$PMNG,$PRM30,$SC04,$MDL3,$W38B,$MT301,$CPF0,$RSF1&crop=1150,647,390,180g"
    },
    {
      id: 3,
      name: "Model X",
      price: "Starting at $99,990",
      image: "https://static-assets.tesla.com/configurator/compositor?context=design_studio_2?&bkba_opt=1&view=FRONT34&size=600&model=mx&options=$MDLX,$MTX13,$PMNG,$WX00,$APFS,$CC02,$SC04,$CPF0,$IBE00,$ST1Y,$TW01&crop=1250,703,340,160"
    },
    {
      id: 4,
      name: "Model Y",
      price: "Starting at $39,990",
      image: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-Model-Y-2-v3.jpg"
    },
    {
      id: 5,
      name: "Cybertruck",
      price: "Starting at $79,990",
      image: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Vehicles-Cybertruck-1x.png"
    },
    {
      id: 6,
      name: "Roadster",
      price: "Coming Soon",
      image: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_220,c_scale/dpr_2.0/Mega-Menu-Roadster.jpg"
    }
  ];

  return (
    <div className="product-grid">

      {products.map((product) => (
        <Product
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
        />
      ))}

    </div>
  );
}

export default Vehicles;
