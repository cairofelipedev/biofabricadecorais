import React, { useEffect } from 'react';

const PagSeguroScript = () => {
    useEffect(() => {
        const script = document.createElement('script');
        script.src = "https://assets.pagseguro.com.br/checkout-sdk-js/rc/dist/browser/pagseguro.min.js";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return null;
};

export default PagSeguroScript;
