import axios from 'axios';
let refreshRequest=null;

const API=axios.create({ //creating reuseble axios instance
    baseURL:"http://127.0.0.1:8000/api/",  // django backend url
    headers:{
        'content-type':'application/json',  //specifies json data format

    },
});
API.interceptors.request.use( //runs before every request is sent to backend
    (config)=>{
        const accessToken=localStorage.getItem("access") || localStorage.getItem("access_token");
        const isPublicEndpoint=/^(login|register|token\/refresh)\//.test(config.url || "");
        if(accessToken && !isPublicEndpoint){
            config.headers.Authorization=`Bearer ${accessToken}`;
            //bearer identifies the type of token being used for authentication
        }
        return config; //sends the modified config object with the added autherization
    },
    (error)=>{
        return Promise.reject(error);
    }
);

API.interceptors.response.use(
    (response)=>response,
    async(error)=>{
        const request=error.config;
        const isPublicEndpoint=/^(login|register|token\/refresh)\//.test(request?.url||"");
        if(error.response?.status!==401||!request||request._retry||isPublicEndpoint){
            return Promise.reject(error);
        }

        const refreshToken=localStorage.getItem("refresh")||localStorage.getItem("refresh_token");
        if(!refreshToken){
            return Promise.reject(error);
        }

        request._retry=true;
        if(!refreshRequest){
            refreshRequest=axios.post(`${API.defaults.baseURL}token/refresh/`,{
                refresh:refreshToken
            }).then(({data})=>{
                if(!data.access){
                    throw new Error("Token refresh response did not include an access token.");
                }
                localStorage.setItem("access",data.access);
                return data.access;
            }).catch((refreshError)=>{
                localStorage.removeItem("access");
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh");
                localStorage.removeItem("refresh_token");
                throw refreshError;
            }).finally(()=>{
                refreshRequest=null;
            });
        }

        try{
            const accessToken=await refreshRequest;
            request.headers=request.headers||{};
            request.headers.Authorization=`Bearer ${accessToken}`;
            return API(request);
        }catch(refreshError){
            return Promise.reject(refreshError);
        }
    }
);

export default API; //make API available in other files