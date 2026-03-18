import { useEffect } from "react";

export default function TechCarousel() {

  useEffect(() => {
    const carousel = document.getElementById("carousel");
    if (!carousel) return;

    const items = carousel.querySelectorAll(".carousel-item");

    function highlightCenterItem() {
      const containerCenter = carousel.offsetWidth / 2;

      let minDistance = Infinity;
      let activeItem = null;

      items.forEach((item) => {
        const itemCenter = item.offsetLeft + item.offsetWidth / 2;

        const distance = Math.abs(
          itemCenter - (carousel.scrollLeft + containerCenter)
        );

        item.classList.remove("active");

        if (distance < minDistance) {
          minDistance = distance;
          activeItem = item;
        }
      });

      if (activeItem) activeItem.classList.add("active");
    }

    highlightCenterItem();
    const interval = setInterval(highlightCenterItem, 200);

    return () => clearInterval(interval);
  }, []);

  const icons = [
    "html5","css3","javascript","react","nodejs","mongodb","git","github"
  ];

  return (
    <div className="carousel-container reveal">
      <div className="carousel-track" id="carousel">

        {[...icons, ...icons].map((icon, i) => (
          <div className="carousel-item" key={i}>
            <img
              src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}/${icon}-original.svg`}
              alt={icon}
            />
          </div>
        ))}

      </div>
    </div>
  );
}