module.exports = ( sequelize, DataTypes ) => {

    const State_led = sequelize.define('State_led', {
        id_led: {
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

    return State_led;
};