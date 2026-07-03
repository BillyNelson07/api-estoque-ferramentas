import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Unidade = sequelize.define(
  "Unidade",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    endereco: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "unidade",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

export default Unidade;
