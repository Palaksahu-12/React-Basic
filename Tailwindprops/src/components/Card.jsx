

function Card({username}) {
  console.log(username);
  return (
    <div className="max-w-sm rounded overflow-hidden rounded-2xl shadow-xl bg-white transform transition duration-300 hover:scale-105 m-20">
       <img
         className="w-full h-56 object-cover"
         src="/sunset.jpg"
         alt="Sunset"
        />

      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2 text-black">{username}</div>
        <p className="text-gray-700 text-base">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus
          quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
        </p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          #photography
        </span>
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          #travel
        </span>
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          #winter
        </span>
      </div>
    </div>
  );
}

export default Card