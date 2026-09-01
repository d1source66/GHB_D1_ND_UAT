using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace GHB_D1.Models
{
    public class RoleData
    {
        public string Group_Report { get; set; }
        public string Module_Name { get; set; }
        public string Role_Name { get; set; }

        public int List_Role { get; set; }
        public int Create_Role { get; set; }
        public int View_Role { get; set; }
        public int Update_Role { get; set; }
        public int Delete_Role { get; set; }
        public int Export_Role { get; set; }
        public int Is_Active { get; set; }
        
    }
}