import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Unidade from "./Unidade.js";

const Ferramenta = sequelize.define(
  "Ferramenta",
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
    quantidade: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ultimaMovimentaçao: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "ferramenta",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

Ferramenta.belongsTo(Unidade, {
  foreignKey: { allowNull: false },
  onDelete: "CASCADE",
});
Unidade.hasMany(Ferramenta, { foreignKey: { allowNull: false } });

export default Ferramenta;
