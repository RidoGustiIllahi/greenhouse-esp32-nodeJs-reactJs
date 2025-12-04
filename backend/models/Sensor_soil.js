module.exports = ( sequelize, DataTypes ) => {

    const Sensor_soil = sequelize.define('Sensor_soil', {
        id_soil: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true
        },
        moisture: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    });

    return Sensor_soil;
};