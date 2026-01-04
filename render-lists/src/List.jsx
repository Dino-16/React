import PropTypes from 'prop-types';


function List({
    category = "Fruits", 
    items = []
}) {
/*
    const fruits = [{id: 1, name:"apple", calories: 95}, 
                    {id: 2, name:"orange", calories: 105}, 
                    {id: 3,name:"banana", calories: 50}];
        
    //fruits.sort((a, b) => a.name.localeCompare(b.name)); // ALPHABETICAL
    //fruits.sort((a, b) => b.name.localeCompare(a.name)); // REVERSE ALPHABETICAL

    //fruits.sort((a, b) => a.calories - b.calories); //Numeric
    //fruits.sort((a, b) => b.calories - a.calories); //Reverse Numeric


    /*const listItems = fruits.map(fruit => <li key={fruit.id}>
                                            {fruit.name}: &nbsp;
                                            <b>{fruit.calories}</b></li>);
        */

    //const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
 /*   
    const highCalFruits = fruits.filter(fruit => fruit.calories >= 100);

    const listItems = highCalFruits.map(highCalFruit => <li key={highCalFruit.id}>
                                            {highCalFruit.name}: &nbsp;
                                            <b>{highCalFruit.calories}</b></li>);
    
    */

    const listItems = items.map(item => <li key={item.id}>
                                            {item.name}: &nbsp;
                                            <b>{item.calories}</b></li>);


    return(
        <>
            <h3 className="list-category">{category}</h3>
            <ul className="list-items">{listItems}</ul>
        </>
    );

}

List.propTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({id: PropTypes.number, 
                                              name: PropTypes.string, 
                                              calories: PropTypes.number})),
}

export default List