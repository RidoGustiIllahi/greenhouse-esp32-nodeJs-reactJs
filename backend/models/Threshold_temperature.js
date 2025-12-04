module.exports = ( sequelize, DataTypes ) => {

    const Threshold_temperature = sequelize.define('Threshold_temperature', {
        id_temperature: {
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

    return Threshold_temperature;
};