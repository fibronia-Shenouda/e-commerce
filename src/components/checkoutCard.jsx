export const CheckoutCard = (props) => {
  return (
    <div className="card p-3 mb-2">
      <div className="d-flex justify-content-between">
        <div className="d-flex gap-3">
          <img width={80} height={80} className="rounded" src={props.image} alt="" />
          <div>
            <h5>{props.name}</h5>
            <p>Price: ${props.price}</p>
          </div>
        </div>
        <button
          className="btn btn-danger"
          style={{ width: "fit-content", height: "fit-content" }}
          onClick={() => props.onRemove(props.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};
