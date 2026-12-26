import socket
_g=socket.getaddrinfo
socket.getaddrinfo=lambda h,p,f=0,*a,**k:_g(h,p,socket.AF_INET,*a,**k)
socket.setdefaulttimeout(60)
