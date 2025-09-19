const {
  findBusById,
  findAllBuses,
  findBusWithOperator,
  findBusWithBothCompanies,
  createBus,
  updateBus,
  deleteBus,
} = require("../helpers/bus.helper");

const getBusById = async (req, res) => {
  try {
    const { id } = req.params;
    const bus = await findBusById(id);
    if (!bus) {
      return res.status(404).json({ message: "Bus not found" });
    }

    if (!req.query.includeCompanies) {
      return res.status(200).json(bus);
    }

    if (bus.operatorCompany?.toString() === bus.companyId?.toString()) {
      const busWithOperator = await findBusWithOperator(id);
      return res.status(200).json(busWithOperator);
    } else {
      const busWithBoth = await findBusWithBothCompanies(id);
      return res.status(200).json(busWithBoth);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllBuses = async(req, res) => {
    try {
        const {operatorCompany, companyId, type} = req.query;
        const filters = {};
        if (operatorCompany) filters.operatorCompany = operatorCompany;
        if (companyId) filters.companyId = companyId;
        if (type) filters.type = type;
        const buses = await findAllBuses(filters);
        res.status(200).json(buses);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

const createNewBus = async (req, res) => {
    try {
        const newBus = await createBus(req.body);
        res.status(201).json(newBus);
    } catch(error) {
        res.status(400).json({message: error.message})
    }
};

const updateBusById = async (req, res) => {
    try {
        const updatedBus = await updateBus (req.params.id, req.body);
        if (!updatedBus) {
            return res.status(404).json({message: 'Bus not found'});
        }
        res.json(updatedBus)
    }catch (error) {
        res.status(400).json({message: error.message});
    }
};

const deleteBusById = async (req, res) => {
    try { 
        const deletedBus = await deleteBus(req.params.id);
        if (!deletedBus) {
            return res.status(404).json({message: 'Bus not found'});
        }
        res.status(200).json({message: 'Bus deleted successfully'})
    }catch (error) {
        res.status(500).json({message: error.message})
    }
};

module.exports = {
    getBusById,
    getAllBuses,
    createNewBus,
    updateBusById,
    deleteBusById,
};
