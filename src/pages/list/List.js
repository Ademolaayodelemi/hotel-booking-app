import { useLocation } from "react-router-dom"
import Header from "../../components/header/Header"
import Navbar from "../../components/navbar/Navbar"
import "./list.css"
import { useState } from "react"
import { format } from "date-fns"
import { DateRange } from "react-date-range"
import SearchItem from "../../components/searchItem/SearchItem"

const List = () => {

const location = useLocation(); //Here useLocation() is use to receive all the data that is pass down from the useNavigate() in the <Header/> component.
const [destination, setDestination] = useState(location.state.destination);
const [date, setDate] = useState(location.state.date);
const [openDate, setOpenDate] = useState(false);
const [options, setOptions] = useState(location.state.options);

  return (
    <div>
      <Navbar/>
      <Header type = "list"/> {/* The attribute type = "list" here is used to hide some contents. check inside component <Header/> code for how this is done  */}
      <div className="listContainer">
        <div className="listWrapper">
          <div className="listSearch">
            <h1 className="lsTitle">Search</h1>
            <div className="lsItem">
              <label>Destination</label>
              <input placeholder={destination} type="text" />
            </div>
            <div className="lsItem">
              <label>Check-in Date</label>
              <span onClick={ () => setOpenDate(!openDate)}>{`${format(date[0].startDate, "dd/MM/yyyy")} to ${format(date[0].endDate, "dd/MM/yyyy")} `}</span>
              { openDate &&
                 <DateRange 
                  onChange={item => setDate([item.selection])}
                  ranges={date}
                  minDate={new Date()} //With "new Date()" as the minimum date (minDate), this will prevent user from picking previous/past date.
                />}
            </div>
            <div className="lsItem">
              <label>Options</label>
              <div className="lsOptions">
                <div className="lsOptionItem">
                  <span className="lsOptionText">Min price <small>per night</small> </span>
                  <input type="number" className="lsOptionInput" min={0}/>
                </div> 
                <div className="lsOptionItem">
                  <span className="lsOptionText">Max price <small>per night</small> </span>
                  <input type="number" className="lsOptionInput" min={0}/>
                </div> 
                <div className="lsOptionItem">
                  <span className="lsOptionText">Adult </span>
                  <input 
                    type="number" 
                    className="lsOptionInput" 
                    min={1}
                    placeholder={options.adults}
                    />
                </div> 
                <div className="lsOptionItem">
                  <span className="lsOptionText">Children </span>
                  <input 
                    type="number" 
                    className="lsOptionInput" 
                    min={0}
                    placeholder={options.children}
                    />
                </div> 
                <div className="lsOptionItem">
                  <span className="lsOptionText">Room</span>
                  <input 
                    type="number" 
                    className="lsOptionInput" 
                    min={1}
                    placeholder={options.room}
                    />
                </div> 
              </div>
            </div>
            <button>Search</button>
          </div>
          <div className="listResult">
            <SearchItem />
            <SearchItem />
            <SearchItem />
            <SearchItem />
            <SearchItem />
            <SearchItem />
            <SearchItem />
            <SearchItem />
            <SearchItem />
          </div>
        </div>
      </div>
    </div>
  )
}

export default List
