import { useRef, useEffect } from 'react'
export function useAutoScroll(dependencies) {
    const containerRef = useRef(null);

    // useRef= automatically save an html element from the componenet 
    // ref = container with special react features
    //const chatMessgaesRef = React.useRef(null);

    // react run this function after componenet created or updated and the array controls when useEffect runs , [chatMessages] = run this function every time chatMessages changes 
    useEffect(() => {
        const containerElem = containerRef.current;
        if (containerElem) {
            containerElem.scrollTop = containerElem.scrollHeight //SCROLL all to the bottom
        }
    }, dependencies);

    return containerRef;
}