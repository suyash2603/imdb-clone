import React from "react";

function MovieCard({
  movieObj,
  poster_path,
  name,
  handleAddtoWatchList,
  handleRemoveFromWatchList,
  watchList,
}) {
  function doesContain(movieObj) {
    for (let i=0;i<watchList.length;i++){
      if (watchList[i].id === movieObj.id) {
        return true;
      }
    
    }
    return false;
  }

  return (
    <div
      className="h-[40vh] w-[170px] bg-center bg-cover rounded-xl hover:scale-110 duration-300 hover:cursor-pointer relative"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${poster_path})`,
      }}
    >
      {doesContain(movieObj) ? (
        <div
          onClick={() => handleRemoveFromWatchList(movieObj)}
          className="absolute top-2 right-2 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60"
        >
          &#10060;
        </div>
      ) : (
        <div
          onClick={() => handleAddtoWatchList(movieObj)}
          className="absolute top-2 right-2 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60"
        >
          &#10084;
        </div>
      )}
      <div className="absolute bottom-0 w-full p-2 text-center bg-gray-900/60 text-white text-xl rounded-b-xl">
        {name}
      </div>
    </div>
  );
}

export default MovieCard;
