module.exports = ( sequelize, DataTypes ) => {

    const State_servo = sequelize.define('State_servo', {
        id_servo: {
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

    return State_servo;
};