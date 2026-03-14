FROM nginx:alpine

RUN apk add --no-cache openvpn

RUN echo -e '#!/bin/sh\n\
openvpn --config /etc/openvpn/client.ovpn --route-nopull --route 192.168.50.0 255.255.255.0 vpn_gateway --daemon\n\
sleep 5\n\
nginx -g "daemon off;"' > /start.sh

RUN chmod +x /start.sh

CMD ["/start.sh"]
