import React, { Component } from "react";
import { Dropdown, Form } from "react-bootstrap";
import List from "./List";

class FilteredList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      search: "",
      type: "All",
    };
  }

  onSearch = (event) => {
    this.setState({
      search: event.target.value.toLowerCase(),
    });
  };

  onFilter = (eventKey) => {
    this.setState({
      type: eventKey,
    });
  };

  filterItem = (item) => {
    const matchesSearch = item.name.toLowerCase().includes(this.state.search);

    const matchesType =
      this.state.type === "All" || item.type === this.state.type;

    return matchesSearch && matchesType;
  };

  render() {
    const filteredItems = this.props.items.filter(this.filterItem);

    return (
      <div>
        <Form.Control
          type="text"
          placeholder="Search..."
          onChange={this.onSearch}
          className="mb-3"
        />

        <Dropdown onSelect={this.onFilter} className="mb-3">
          <Dropdown.Toggle variant="primary">Filter</Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item eventKey="All">All</Dropdown.Item>
            <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
            <Dropdown.Item eventKey="Vegetable">Vegetables</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        <List items={filteredItems} />
      </div>
    );
  }
}

export default FilteredList;
