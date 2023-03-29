import {Link} from 'react-router-dom';

export default function Header({
    heading,
    paragraph,
    linkName,
    linkUrl="#"
}){
    return(
        <div className="mb-10">
            <div className="flex justify-center">
                <img 
                    alt=""
                    className=" h-20 "
                    src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png"/>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                {heading}
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600 mt-5">
            {paragraph} {' '}
            <Link to={linkUrl} className="font-medium text-purple-600 hover:text-purple-500">
                {linkName}
            </Link>
            </p>
        </div>
    )
}

// srcset="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png 1024w, https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-300x89.png 300w, https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-768x228.png 768w, https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1536x456.png 1536w, https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1568x466.png 1568w, https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo.png 1824w"