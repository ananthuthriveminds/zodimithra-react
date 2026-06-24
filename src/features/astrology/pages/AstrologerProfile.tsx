import React from "react";
import { Star, Clock3, Phone, Languages, Briefcase } from "lucide-react";
import AppBar from "@/features/shared/components/AppBar";
import { useNavigate } from "react-router-dom";

const reviews = [
  {
    id: 1,
    name: "Akhilesh",
    image: "https://i.pravatar.cc/100?img=12",
    daysAgo: "2 days ago",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya",
    image: "https://i.pravatar.cc/100?img=5",
    daysAgo: "3 days ago",
    rating: 5,
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?w=400",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400",
  "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400",
];

const AstrologerProfile = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full mb-6">
      {/* Header */}
      <AppBar
        title="Astrologer Profile"
        showBackButton
        onBack={() => navigate(-1)}
      />
      <div className="pt-20 px-4">
        {/* Profile Card */}
        <div className="p-4 shadow-sm rounded-3xl">
          <div className="flex items-start justify-between">
            <div className="flex gap-3">
              <img
                src="https://i.pravatar.cc/150?img=15"
                alt="Pandit"
                className="w-16 h-16 rounded-full object-cover"
              />

              <div>
                <h2 className="font-bold text-[#0A0A0A] font-header">Pandit Sharma Ji</h2>

                <p className="text-xs text-[#0A0A0A] font-header">
                  Numerologist, Vedic, Vastu
                </p>

                <div className="flex items-center gap-1 mt-1">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-header font-medium">4.5</span>
                  <span className="text-xs font-header text-[#0A0A0A]">21k+ orders</span>
                </div>
              </div>
            </div>

            <button className="bg-[#2D126B] font-header text-white text-xs px-4 py-2 rounded-md font-medium">
              Follow
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 mt-6 border rounded-xl overflow-hidden">
            <div className="text-center py-3 border-r">
              <p className="font-semibold text-[#2D126B] font-header text-sm">Hindi, English</p>
              <p className="text-xs text-[#0A0A0A] font-header pt-1">Languages</p>
            </div>

            <div className="text-center py-3 border-r">
              <p className="font-semibold text-[#2D126B] font-header text-sm">₹30/Min</p>
              <p className="text-xs text-[#0A0A0A] font-header pt-1">Price</p>
            </div>

            <div className="text-center py-3">
              <p className="font-semibold text-[#2D126B] font-header text-sm">10 Years</p>
              <p className="text-xs text-[#0A0A0A] font-header pt-1">Experience</p>
            </div>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="p-4">
        <h3 className="font-semibold font-header text-[#2D126B] text-center mb-2">About</h3>

        <p className="text-sm font-header text-[#0A0A0A] leading-relaxed">
          Join Pandit Kumar for a peaceful evening meditation and chanting
          session. This guided practice combines ancient breathing techniques
          and spiritual wisdom.
          <span className="text-[#2D126B] font-header font-medium cursor-pointer">
            {" "}
            Read More
          </span>
        </p>
      </div>
      {/* Gallery */}
    <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 px-4">
        {gallery.map((img, index) => (
          <img
            key={index}
            src={img}
            alt=""
            className="h-45 w-35 object-cover rounded-xl"
          />
        ))}
      </div>

      {/* Consultation */}
      <div className="px-3 mt-5">
        <button className="w-full bg-[#2D126B] text-white py-3 rounded-xl font-medium">
          Book Consultation
        </button>

        <div className="grid grid-cols-2 gap-3 mt-3">
          <button className="bg-[#E87FB633] border-solid border border-[#D1197E] text-[#D1197E] py-3 rounded-xl flex justify-center items-center gap-2 font-header font-bold">
            <Clock3 size={16} />
            ₹20/min
          </button>

          <button className="bg-[#8174a333] border border-solid border-[#2D126B] text-[#2D126B] py-3 rounded-xl flex justify-center items-center gap-2 font-bold font-header">
            <Phone size={16} />
            ₹30/min
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div className="px-4 mt-12">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="w-[70%] shrink-0 bg-white rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-10 h-10 rounded-full"
                />

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-medium">{review.name} | </h4>
                    <p className="text-xs text-[#0A0A0A]">{review.daysAgo}</p>
                  </div>

                  <div className="flex mt-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-8 bg-[#2D126B] text-white py-3 rounded-full font-medium">
          View all Reviews
        </button>
      </div>
    </div>
  );
};

export default AstrologerProfile;
