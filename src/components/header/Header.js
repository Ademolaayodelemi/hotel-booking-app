import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBed,
  faCalendarDays,
  faCar,
  faPerson,
  faPlane,
  faTaxi, 
} from "@fortawesome/free-solid-svg-icons"
import "./header.css"
import { DateRange } from 'react-date-range';
import { useState } from "react";
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";

const Header = ({type}) => {
  const [destination, setDestination] = useState("");
  const [openDate, setOpendate] = useState(false);
  const [date, setDate] = useState([ {startDate: new Date(),
    endDate: new Date(),
    key: 'selection'}
  ]);
  const [openOptions, setOpenOptions] = useState(false);
  const [options, setOptions] = useState({
    adults: 1, 
    children: 0, 
    room: 1
  });
  
  const handleOption = (name, operation) => {
    // console.log(name)
    setOptions(prev => {
      return { ...prev, [name]: operation === 'incr' ? options[name] +1 : options[name] -1 }
      // in the above, [name] is dynamic, it could be any of the above value property(adults, children or room).
      // "(name]: operation === 'incr' ? options[name] +1 : options[name] -1)" [name]: operation === 'incr' here is creating a new instance of the previous(already stored [name](value depends on the arguement passed))
      //that will override the old [name] with a modified value (the modified value depends on the outcome of "operation === 'incr' ? options[name] +1 : options[name] -1")
      // The result/outcome of "operation === 'incr' ? options[name] +1 : options[name] -1" will be the new value of [name](e.g adults, children or room)
      // options[name] ([name] here is also dynamic because the value can also change). options[name] is another way of options.room etc. which is initially equal to 1
      // operation === 'incr' ? options[name] +1 : options[name] -1 } will generate a new value(dependining on the if statement) that will be stored in [name]:
      //CHECK BOTTOM OF THIS TAB FOR FULL EXPLAINATION
    })
  };

  const navigate = useNavigate();

  const handleSearch = () => {
    //As you are redirecting/navigating to another page, using useNavigate(), you can and pass along some data e.g {destination, date, options} to the page you're navigating to.
    //In the page, use useLocation() to receive all the data that is pass along.
    navigate("./hotels", {state: {destination, date, options}});  
  }

  return (
    <div className="header">
      <div className={type == "list" ? "headerContainer listMode" : "headerContainer"}> {/*This part means anywhere this component (<Header/>) is used with attribute type="list" (<Header type = "list"/>), USE the CSS class "headerContainer listMode" otherwise USE CSS class "headerContainer"*/}
        <div className="headerList">
            <div className="headerListItem active">
              <FontAwesomeIcon icon={faBed} />
              <span>Stays</span>
            </div>
            <div className="headerListItem">
              <FontAwesomeIcon icon={faPlane} />
              <span>Flights</span>
            </div>
            <div className="headerListItem">
              <FontAwesomeIcon icon={faCar} />
              <span>Car rentals</span>
            </div>
            <div className="headerListItem">
              <FontAwesomeIcon icon={faBed} />
              <span>Attractions</span>
            </div>
            <div className="headerListItem">
              <FontAwesomeIcon icon={faTaxi} />
              <span>Airport taxis</span>
            </div>
          </div>
          { type !== "list" && // This means: the below contents will only be display if there is no attribute "type" that its value is equal to "list".
          //Anywhere this component <Header/> is used with attribute type="list" (<Header type = "list"/>) the below contents will not be displayed on the screen.
            <> 
              <h1 className="headerTitle">A lifetime of discounts? It's Genius.</h1>
              <p className="headerDesc">
                  Get rewarded for your travels – unlock instant savings of 10% or
                  more with a free Larrybooking account
              </p>
              <button className="headerBtn">Sign in / Register</button>
              <div className="headerSearch">
                <div className="headerSearchItem">
                <FontAwesomeIcon icon={faBed} className="headerIcon" />
                    <input
                      type="text"
                      placeholder="Where are you going?"
                      className="headerSearchInput"
                      onChange={e => setDestination(e.target.value)}
                    />
                </div>
                <div className="headerSearchItem">
                  <FontAwesomeIcon icon={faCalendarDays} className="headerIcon" />
                  <span onClick={() => setOpendate(!openDate)} className="headerSearchText">{`${format(date[0].startDate, "dd/MM/yyyy")} to ${format(date[0].endDate, "dd/MM/yyyy")} `}</span>
                  {openDate && <DateRange
                    className="date"
                    editableDateInputs={true}
                    onChange={item => setDate([item.selection])}
                    moveRangeOnFirstSelection={false}
                    ranges={date}
                    minDate={new Date()} //With "new Date()" as the minimum date (minDate), this will prevent user from picking previous/past date.
                  />}
                </div>
                <div className="headerSearchItem">
                  <FontAwesomeIcon icon={faPerson} className="headerIcon" />
                  <span onClick={()=> setOpenOptions(!openOptions)} className="headerSearchText">{`${options.adults} adult ${options.children} children ${options.room} room `}</span>
                    { openOptions && <div className="options">
                      <div className="optionItem">
                        <span className="optionText">Adult</span>
                        <div className="optionCounter">
                          <button className="optionCounterButton" onClick={()=>handleOption('adults', 'decr')} disabled={options.adults <= 1}>-</button>
                          <span className="optionCounterNumber">{options.adults}</span>
                          <button className="optionCounterButton" onClick={()=>handleOption('adults', 'incr')}>+</button>
                        </div>
                      </div>
                      <div className="optionItem">
                        <span className="optionText">Children</span>
                        <div className="optionCounter">
                          <button className="optionCounterButton" onClick={()=>handleOption('children', 'decr')} disabled={options.children <= 0}>-</button>
                          <span className="optionCounterNumber">{options.children}</span>
                          <button className="optionCounterButton" onClick={()=>handleOption('children', 'incr')}>+</button>
                        </div>
                      </div>
                      <div className="optionItem">
                        <span className="optionText">Room</span>
                        <div className="optionCounter">
                          <button className="optionCounterButton" onClick={()=>handleOption('room', 'decr')} disabled={options.room <= 1}>-</button>
                          <span className="optionCounterNumber">{options.room}</span>
                          <button className="optionCounterButton" onClick={()=>handleOption('room', 'incr')}>+</button>
                        </div>
                      </div>
                    </div> }
                </div>
                <div className="headerSearchItem">
                  <button className="headerBtn" onClick={handleSearch}>Search</button>
                </div>
              </div> 
            </>
          }
      </div>
    </div>
  )
}

export default Header

// { ...prev }: This is using the spread operator (...) to create a shallow copy of the prev object. It's a way of copying all the properties from the prev object into a new object.

// [name]: This is the property key in the new object, and it's dynamically set based on the value of the name variable.

// operation === 'incr' ? options[name] + 1 : options[name] - 1: This is a ternary operator, which is a concise way to write an 
// if-else statement. It checks whether the value of the operation variable is equal to the string 'incr'. If it is, the value associated with the [name] property is 
// incremented by 1 (options[name] + 1); otherwise, it's decremented by 1 (options[name] - 1).
// So, in plain English, this line of code is updating an object by either incrementing or decrementing the value associated with the
// property specified by the name variable based on the value of the operation variable. If operation is equal to 'incr', the value is increased by 1; otherwise, it is decreased by 1.
