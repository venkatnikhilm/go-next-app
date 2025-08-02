FROM golang:1.23-alpine

WORKDIR /app

COPY . .

#Download and install dependencies
RUN go get -d -v ./...

RUN go build -o api .

EXPOSE 8000

CMD ["./api"]

