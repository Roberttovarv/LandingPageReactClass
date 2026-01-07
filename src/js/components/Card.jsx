export const Card = ({nombre, imageURL, description}) => (
    <div class="card" style={{width: "18rem"}}>
  <img src={imageURL} class="card-img-top" alt="..." />
  <div class="card-body">
    <h5 class="card-title">{nombre}</h5>
    <p class="card-text">{description}</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
)