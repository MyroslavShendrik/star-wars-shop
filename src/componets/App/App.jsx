
import React, { Component } from "react";

import { Section } from "@/componets/Section/Section.jsx";
import CardList from "@/componets/CardList/CardList.jsx";
import { Filtration } from "@/componets/Filtration/Filtration.jsx";

import products from "@/json/star-wars-shop.json";

export class App extends Component {
  state = {
    productsArr: products,
    title: "Магазин по всесвіту Star Wars",
    bgColor: "green",
    activeFilter: "all",
  };

  // Показати всі товари
  allFiltration = () => {
    console.log("Клік по кнопці Всі товари");

    this.setState({
      productsArr: products,
      title: "Магазин по всесвіту Star Wars",
      bgColor: "green",
      activeFilter: "all",
    });
  };

  // Фільтрація іграшок
  toyFiltration = () => {
    console.log("Клік по кнопці Іграшки");

    const type = "toy";
    const toys = products.filter((item) => item.type === type);

    this.setState({
      productsArr: toys,
      title: "Магазин іграшок Star Wars",
      bgColor: "yellow",
      activeFilter: "toy",
    });
  };

  // Фільтрація книг
  bookFiltration = () => {
    console.log("Клік по кнопці Книги");

    const type = "book";
    const books = products.filter((item) => item.type === type);

    this.setState({
      productsArr: books,
      title: "Книги та комікси Star Wars",
      bgColor: "lightblue",
      activeFilter: "book",
    });
  };

  // Фільтрація одягу та сувенірів
  merchFiltration = () => {
    console.log("Клік по кнопці Одяг та сувеніри");

    const type = "merch";
    const merch = products.filter((item) => item.type === type);

    this.setState({
      productsArr: merch,
      title: "Одяг та сувеніри Star Wars",
      bgColor: "lightpink",
      activeFilter: "merch",
    });
  };

  // Фільтрація квитків
  ticketFiltration = () => {
    console.log("Клік по кнопці Квитки та події");

    const type = "ticket";
    const tickets = products.filter((item) => item.type === type);

    this.setState({
      productsArr: tickets,
      title: "Квитки та події Star Wars",
      bgColor: "orange",
      activeFilter: "ticket",
    });
  };

  render() {
    const { productsArr, title, bgColor, activeFilter } = this.state;

    return (
      <>
        <Filtration
          onAllFiltration={this.allFiltration}
          onToyFiltration={this.toyFiltration}
          onBookFiltration={this.bookFiltration}
          onMerchFiltration={this.merchFiltration}
          onTicketFiltration={this.ticketFiltration}
          activeFilter={activeFilter}
        />

        <Section title={title} bgColor={bgColor}>
          <CardList items={productsArr} />
        </Section>
      </>
    );
  }
}
