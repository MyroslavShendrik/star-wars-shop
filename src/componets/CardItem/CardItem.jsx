import { useState } from "react";
import {
  FaImage,
  FaCamera,
  FaImages,
  FaTag,
  FaBoxOpen,
  FaChild,
  FaVenusMars,
  FaFilm,
  FaUserAstronaut,
  FaCalendarAlt,
  FaHourglassHalf,
  FaDollarSign,
  FaAlignLeft,
  FaLightbulb,
  FaListUl,
  FaCartPlus,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { GiLightSabers } from "react-icons/gi";

import { useTheme } from "@/componets/ThemeProvider/ThemeProvider.jsx";
import ImageLightbox from "@/componets/ImageLightbox/ImageLightbox.jsx";
import css from "./CardItem.module.css";
import defaultImage from "./default.jpg"; //! Дефолтне зображення
// import {setBgColor} from "@/utils"
import {getManufacturingYears} from "@/utils";

//! Текстове поле з іконкою: розмір іконки береться з theme.iconSize
function Field({ icon: Icon, label, children }) {
  const theme = useTheme();

  return (
    <p className={css.textField}>
      <span className={css.fieldIcon}>
        <Icon size={theme.iconSize.sm} aria-hidden="true" />
      </span>
      {label}: <span className={css.textFieldValue}>{children}</span>
    </p>
  );
}

export default function CardItem({
  name,
  imageReal = defaultImage,
  imageAdditional = [],
  imageToy = defaultImage,
  category,
  productType,
  age,
  gender,
  showMovie,
  character,
  year,
  price,
  discription,
  interestingInfo,
  features,
  wikipedia
}) {
  const theme = useTheme();

  //! Індекс відкритого слайда: -1 — лайтбокс закритий
  const [index, setIndex] = useState(-1);
  //! Зображення, які не завантажилися
  const [brokenImages, setBrokenImages] = useState([]);

  //! Замість "битого" зображення показуємо default.jpg (і в картці, і в лайтбоксі)
  const getSrc = (src) => (brokenImages.includes(src) ? defaultImage : src);

  const handleImageError = (src) => {
    setBrokenImages((prev) => (prev.includes(src) ? prev : [...prev, src]));
  };

  //! Порядок: 0 — основне, 1 — фото товару, далі — додаткові
  const slides = [
    { src: imageReal, description: "Основне зображення" },
    { src: imageToy, description: "Фото товару" },
    ...imageAdditional.map((src) => ({ src, description: "Додаткове фото" })),
  ].map((slide) => ({
    src: getSrc(slide.src),
    alt: `${name} — ${slide.description.toLowerCase()}`,
    title: name,
    description: slide.description,
  }));

  return (
    <>
      <h3
        // style={{
        //   marginBottom: 12,
        //   padding: "12px 16px",
        //   fontSize: 32,
        //   textAlign: "center",
        //   borderRadius: 8,
        //   backgroundColor: "yellow",
        //   color: "blue",
        // }}
        className={css.itemTitle}
      >
        {name}
      </h3>

      <h4 className={css.imageTitles}>
        <FaImage size={theme.iconSize.sm} aria-hidden="true" />
        Основне зображення
      </h4>
      <button type="button" className={css.imageButton} onClick={() => setIndex(0)}>
        <img
          src={getSrc(imageReal)}
          alt={`${name} — основне зображення`}
          onError={() => handleImageError(imageReal)}
        />
      </button>
      {wikipedia && (
        <a href={wikipedia} target="_blank" rel="noreferrer noopener">
          <FaExternalLinkAlt size={theme.iconSize.sm} aria-hidden="true" /> Читати у Вікіпедії
        </a>
      )}

      <h4 className={css.imageTitles}>
        <FaCamera size={theme.iconSize.sm} aria-hidden="true" />
        Фото товару
      </h4>
      <button type="button" className={css.imageButton} onClick={() => setIndex(1)}>
        <img
          src={getSrc(imageToy)}
          alt={`${name} — фото товару`}
          onError={() => handleImageError(imageToy)}
        />
      </button>

      <h4 className={css.imageTitles}>
        <FaImages size={theme.iconSize.sm} aria-hidden="true" />
        Додаткове зображення
      </h4>
      <div className={css.additionalImageBox}>
        {imageAdditional.map((image, i) => (
          <button
            key={i}
            type="button"
            className={css.imageButton}
            onClick={() => setIndex(i + 2)}
          >
            <img
              className={css.imageAdditional}
              src={getSrc(image)}
              alt={`${name} — додаткове фото`}
              onError={() => handleImageError(image)}
            />
          </button>
        ))}
      </div>

      <Field icon={FaTag} label="Категорія">{category}</Field>
      <Field icon={FaBoxOpen} label="Тип продукту">{productType}</Field>
      <Field icon={FaChild} label="Вік">{age}</Field>
      <Field icon={FaVenusMars} label="Гендер">{gender}</Field>
      <Field icon={FaFilm} label="Де з'являвся">{showMovie}</Field>
      <Field icon={FaUserAstronaut} label="Герої">{character}</Field>
      <Field icon={FaCalendarAlt} label="Рік випуску">{year}</Field>
      <Field icon={FaHourglassHalf} label="Кількість років випуску">
        {getManufacturingYears(year)}
      </Field>
      <Field icon={FaDollarSign} label="Ціна">{price}</Field>
      <Field icon={FaAlignLeft} label="Опис">{discription}</Field>

      {interestingInfo && (
        <Field icon={FaLightbulb} label="Цікаво">{interestingInfo}</Field>
      )}

      {features && (
        <div>
          <p className={css.textField}>
            <span className={css.fieldIcon}>
              <FaListUl size={theme.iconSize.sm} aria-hidden="true" />
            </span>
            Особливості:
          </p>
          <ul className={css.featureList}>
            {features.map((feature, index) => (
              <li key={index} className={css.featureItem}>
                <GiLightSabers size={theme.iconSize.sm} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        // style={{
        //   width: "70%",
        //   margin: "20px auto",
        //   padding: "16px 32px",
        //   backgroundColor: "#008080",
        //   ...
        // }}
        className={css.button}
        type="button"
      >
        <FaCartPlus size={theme.iconSize.md} aria-hidden="true" />
        Додати до кошику
      </button>

      <ImageLightbox slides={slides} index={index} onClose={() => setIndex(-1)} />
    </>
  );
}