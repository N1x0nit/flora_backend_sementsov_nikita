const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Bouquet = sequelize.define(
  "Bouquet",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0.01,
      },
      get() {
        const value = this.getDataValue("price");
        return value === null ? null : Number(value);
      },
    },
    category: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    label: {
      type: DataTypes.STRING(40),
      allowNull: false,
      defaultValue: "",
    },
    alt: {
      type: DataTypes.STRING(180),
      allowNull: false,
      defaultValue: "Flower bouquet",
    },
    imageKey: {
      type: DataTypes.STRING(80),
      allowNull: true,
    },
    photoURL: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    favorite: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = Bouquet;
