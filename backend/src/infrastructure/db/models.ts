import sequelize from "./db";
import { DataTypes } from "sequelize";

const Player = sequelize.define("player", {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    name: { type: DataTypes.STRING, unique: true, allowNull: false },
    createdDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    winnersNumber: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: "players" });

const Game = sequelize.define("game", {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    status: { type: DataTypes.STRING, allowNull: false },
    createdDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    finishedDate: { type: DataTypes.DATE, allowNull: true },
}, { tableName: "games" });

const GamePlayer = sequelize.define("game_player", {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    order: { type: DataTypes.INTEGER, allowNull: false },
    isReady: { type: DataTypes.BOOLEAN, defaultValue: false },
    isWinner: { type: DataTypes.BOOLEAN, defaultValue: false },
    totalPoints: { type: DataTypes.INTEGER, defaultValue: 0 },

    // foreign keys
    gameId: { type: DataTypes.UUID, allowNull: false },
    playerId: { type: DataTypes.UUID, allowNull: false },
}, { tableName: "game_players" });

const Card = sequelize.define("card", {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    value: { type: DataTypes.STRING, allowNull: false },
    isHidden: { type: DataTypes.BOOLEAN, defaultValue: true },

    // foreign key
    gamePlayerId: { type: DataTypes.UUID, allowNull: false },
}, { tableName: "cards" });

Player.belongsToMany(Game, { through: GamePlayer, foreignKey: "playerId" });
Game.belongsToMany(Player, { through: GamePlayer, foreignKey: "gameId" });

GamePlayer.belongsTo(Player, { foreignKey: "playerId" });
GamePlayer.belongsTo(Game, { foreignKey: "gameId" });

GamePlayer.hasMany(Card, { foreignKey: "gamePlayerId" });
Card.belongsTo(GamePlayer, { foreignKey: "gamePlayerId" });

export { Player, Game, GamePlayer, Card };