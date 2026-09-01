using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Newtonsoft.Json;
using System.IO;
using GHB_D1.Models;
using System.Web.Hosting;

namespace GHB_D1.Code.Util
{
    public class JsonHelper
    {
        public static ApiPostResponse2 GetSampleData()
        {
            string jsonFile = HostingEnvironment.MapPath("~/user.json");
            string json = File.ReadAllText(jsonFile);
            ApiPostResponse2 user = JsonConvert.DeserializeObject<ApiPostResponse2>(json);
            return user;
        }
    }
}