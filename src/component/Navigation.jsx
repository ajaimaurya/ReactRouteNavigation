import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navigation() {
    return (
        <nav>
            <div>
                <Link to="/">React Tutorial</Link>
            </div>
            <ul>
                <li>
                    <NavLink to="/">Home  </NavLink>
                </li>
                <li>
                    <NavLink to="/about">About  </NavLink>
                </li>
                <li>
                    <NavLink to="/contact">Contact  </NavLink>
                </li>
                <li>
                    <NavLink to="/users">Users  </NavLink>
                </li>
                
            </ul>
        </nav>
    )
}
