import './TrackingPage.css';
import {Header} from '../Components/Header.jsx'
import { useSearchParams } from "react-router"


export function TrackingPage(){
  const [searchParams] = useSearchParams();

  const quantity = searchParams.get("quantity");
  const delivery = searchParams.get("delivery");
  const name     = searchParams.get("name");
  const image    = searchParams.get("image");

  return(
    <>
    <title>Tracking</title>
    
    <Header />
    
    <div className="tracking-page">
      <div className="order-tracking">
        <a className="back-to-orders-link link-primary" href="/orders">
          View all orders
        </a>

        <div className="delivery-date">
          Arriving on {delivery}
        </div>

        <div className="product-info">
          {name}
        </div>

        <div className="product-info">
          Quantity: {quantity}
        </div>

        <img className="product-image" src={image} />

        <div className="progress-labels-container">
          <div className="progress-label">
            Preparing
          </div>
          <div className="progress-label current-status">
            Shipped
          </div>
          <div className="progress-label">
            Delivered
          </div>
        </div>

        <div className="progress-bar-container">
          <div className="progress-bar"></div>
        </div>
      </div>
    </div>
    </>
  )
}