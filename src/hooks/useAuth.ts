import * as Google from "expo-auth-session/providers/google";

export function useAuth(){

	const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
	androidClientId: ''
  });
  
  useEffect(()=>{
	  if(response){
		  if(response.type === 'success'){
			  console.log(response.authentication)
		  }else{
			  console.log("Error al autenticar con google")
		  }
	  }
  },[response])

	const authGoogle = () =>{
		
		promptAsync().catch((e)=>{
			console.error("Error al iniciar la sesión : ", e)
		})	
	}
	
	return {authGoogle}
}