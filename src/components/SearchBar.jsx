import React, {useState} from 'react'
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
const SearchBar = ({onSearch}) => {
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);
        onSearch(value); // Call parent function to filter/search
    };
  return (
    <div>
        <div style ={{position : "relative"}}>
            {/* Search Icon Inside Input */}
            <div>
                <MagnifyingGlassIcon style = {{right : "10%", top : "50%", transform : "translateY(-50%) translateX(25%)" , position : "absolute", strokeWidth :1.6, stroke :"var(--Dark-Gray, #757575)", width :"20px", height:"20px", viewBox :"0 0 16 16", fill :"none"}}/>
            </div>
            <input
                type="text"
                value={query}
                onChange={handleSearch}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Search"
                style={{
                    display: "flex",
                    width: "220px",
                    padding: "6px 18px",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderRadius: "100px",
                    border: `${isFocused ? "2px solid #9747FF" : "1px solid rgba(117, 117, 117, 0.5)"}`,
                    outline: "none",
                    transition: "border 0.2s ease-in-out",
                }}
            />
        </div>
    </div>
  )
}

export default SearchBar