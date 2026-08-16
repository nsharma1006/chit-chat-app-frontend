
import { useSearchParams } from 'react-router'

const MainPage = () => {
   const [searchParams] =  useSearchParams()
   const id = searchParams.get("id")
  return (
    <div>
        {id}
    </div>
  )
}

export default MainPage