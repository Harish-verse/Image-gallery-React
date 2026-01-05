import { Fragment } from "react";
import images from "./images";
import ImageCard from "./imagecard";

const Gallery = () => {
  return (
   <Fragment>
      <h1 className="gallery-title">Image Gallery</h1>

      <div className="gallery">
        {images.map((image) => (
          <ImageCard
            key={image.id}
            url={image.url}
            title={image.title}
            description={image.description}
          />
        ))}
      </div>
    </Fragment>
  );
};

export default Gallery;