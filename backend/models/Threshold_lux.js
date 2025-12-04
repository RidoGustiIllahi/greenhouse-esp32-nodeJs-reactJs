module.exports = ( sequelize, DataTypes ) => {

    const Threshold_lux = sequelize.define('Threshold_lux', {
        id_lux: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true
        },
        value: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        changedBy: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });

    return Threshold_lux;
};