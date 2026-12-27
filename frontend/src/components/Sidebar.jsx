import {NavLink} from "react-router-dom";

function Sidebar(){
    return (
        <div className = "sidebar">
            <h2>LMS</h2>

            <nav>
                <NavLink to ='/'>Dashboard</NavLink>
                <NavLink to ='/books'>Books</NavLink>
                <NavLink to ='/students'>Students</NavLink>
                <NavLink to ='/issues'>Book Issues</NavLink>


            </nav>
        </div>
    );
}
export default Sidebar;