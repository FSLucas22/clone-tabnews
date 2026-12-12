function status(request, response) {
  response.status(200).json({ chave: "teste não tem charset" });
}

export default status;
