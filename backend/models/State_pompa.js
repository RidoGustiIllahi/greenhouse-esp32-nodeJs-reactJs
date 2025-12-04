module.exports = ( sequelize, DataTypes ) => {

    const State_pompa = sequelize.define('State_pompa', {
        id_pompa: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true
        },
        state: {
            type: DataTypes.ENUM('on', 'off'),
            allowNull: false
        },
        changedBy: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });

    return State_pompa;
};