import React from 'react'
import Header from '../../header'
import SearchSystem from '../../search_system'
import NavigationBar from '../../navbar'
import TheMap from '../../map'

export default function Users() {
 return (
    <>
      <div className="wrapper">
         <Header/>
         <SearchSystem/>
         <NavigationBar/>
         <div className="page-content">
            <div className="page-container">
               <br/>
               <div className="row">
                  <div className="col-md-5">
                     <div className="card">
                        <div className="card-body"></div>
                     </div>
                  </div>
               <TheMap/>
               </div>
            </div>
         </div>
      </div>
    </>
 )
    
}
